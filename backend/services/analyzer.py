from __future__ import annotations

import io
import math
from dataclasses import dataclass
from typing import Dict, List, Tuple

import pandas as pd


DATE_COLUMNS = ["date", "transaction date", "posting date"]
DESC_COLUMNS = ["description", "details", "merchant", "narration", "category"]
AMOUNT_COLUMNS = ["amount", "amt", "value", "debit amount", "credit amount"]

CATEGORY_KEYWORDS: Dict[str, List[str]] = {
    "Food & Dining": ["starbucks", "mcdonald", "restaurant", "cafe", "ubereats", "doordash"],
    "Transport": ["uber", "lyft", "taxi", "bolt", "cab", "gas", "fuel", "shell"],
    "Shopping": ["shopping", "amazon", "walmart", "target", "store", "mall"],
    "Groceries": ["grocery", "supermarket", "costco", "aldi", "lidl", "tesco"],
    "Rent & Utilities": ["rent", "electric", "water", "internet", "wifi", "utility"],
    "Entertainment": ["entertainment", "netflix", "spotify", "disney", "itunes", "cinema"],
    "Medical": ["medical", "pharmacy", "hospital", "clinic", "doctor"],
    "Travel": ["travel", "flight", "hotel", "airbnb"],
    "Income": ["salary", "payroll", "wage", "bonus", "income", "interest"],
    "ATM": ["atm"],
    "Other": [],
}


@dataclass
class TransactionColumns:
    date: str
    description: str
    amount: str


def _sanitize(obj):
    """Recursively replace NaN/Inf with None for JSON compliance."""
    if isinstance(obj, float):
        if math.isnan(obj) or math.isinf(obj):
            return None
    elif isinstance(obj, dict):
        return {k: _sanitize(v) for k, v in obj.items()}
    elif isinstance(obj, list):
        return [_sanitize(i) for i in obj]
    return obj


def _detect_columns(df: pd.DataFrame) -> TransactionColumns:
    lower_cols = {c.lower(): c for c in df.columns}

    def pick(candidates: List[str]) -> str:
        for cand in candidates:
            if cand in lower_cols:
                return lower_cols[cand]
        return df.columns[0]

    return TransactionColumns(
        date=pick(DATE_COLUMNS),
        description=pick(DESC_COLUMNS),
        amount=pick(AMOUNT_COLUMNS),
    )


def _load_statement(contents: bytes, filename: str) -> pd.DataFrame:
    buffer = io.BytesIO(contents)
    if filename.lower().endswith(".csv"):
        df = pd.read_csv(buffer)
    else:
        df = pd.read_excel(buffer)

    if df.empty:
        raise ValueError("The uploaded file appears to be empty.")

    col_lower = {c.lower(): c for c in df.columns}

    # Merge Debit/Credit columns into single "amount" column
    if "debit amount" in col_lower and "credit amount" in col_lower:
        debit_col = col_lower["debit amount"]
        credit_col = col_lower["credit amount"]
        df["amount"] = (
            pd.to_numeric(df[credit_col], errors="coerce").fillna(0)
            - pd.to_numeric(df[debit_col], errors="coerce").fillna(0)
        )

    # If no description-like column exists, use Category or Type
    has_desc = any(c in col_lower for c in ["description", "details", "merchant", "narration"])
    if not has_desc:
        if "category" in col_lower:
            df["description"] = df[col_lower["category"]]
        elif "type" in col_lower:
            df["description"] = df[col_lower["type"]]

    return df


def _categorize(description: str, amount: float) -> Tuple[str, str]:
    desc = str(description).lower()
    tx_type = "income" if amount > 0 else "expense"

    for category, keywords in CATEGORY_KEYWORDS.items():
        if any(k in desc for k in keywords):
            return tx_type, category

    if tx_type == "income":
        return tx_type, "Income"
    return tx_type, "Other"


def analyze_statement(contents: bytes, filename: str) -> Dict:
    df = _load_statement(contents, filename)
    cols = _detect_columns(df)

    rename_map = {cols.date: "date", cols.description: "description"}
    if "amount" not in df.columns:
        rename_map[cols.amount] = "amount"

    df = df.rename(columns=rename_map)

    df["amount"] = pd.to_numeric(df["amount"], errors="coerce").fillna(0.0)
    df["date"] = pd.to_datetime(df["date"], dayfirst=True, errors="coerce")
    df = df.dropna(subset=["date"])

    # Fill NaN in text/numeric columns to avoid JSON serialization errors
    df["description"] = df["description"].fillna("Unknown")
    df["amount"] = df["amount"].fillna(0.0)

    df["type"], df["category"] = zip(
        *df.apply(lambda row: _categorize(row["description"], row["amount"]), axis=1)
    )

    income_df = df[df["type"] == "income"]
    expense_df = df[df["type"] == "expense"].copy()
    expense_df["abs_amount"] = expense_df["amount"].abs()

    total_income = float(income_df["amount"].sum())
    total_expenses = float(expense_df["abs_amount"].sum())
    net_balance = total_income - total_expenses

    pie_data = (
        expense_df.groupby("category")["abs_amount"]
        .sum()
        .reset_index()
        .rename(columns={"abs_amount": "value"})
        .to_dict(orient="records")
    )

    line_data = (
        expense_df.groupby("date")["abs_amount"]
        .sum()
        .reset_index()
        .rename(columns={"abs_amount": "value"})
    )
    line_data["date"] = line_data["date"].dt.strftime("%Y-%m-%d")
    line_data_records = line_data.to_dict(orient="records")

    merchants = (
        expense_df.groupby("description")["abs_amount"]
        .sum()
        .reset_index()
        .rename(columns={"abs_amount": "value"})
        .sort_values("value", ascending=False)
        .head(10)
        .to_dict(orient="records")
    )

    largest_category = None
    if pie_data:
        largest_category = max(pie_data, key=lambda x: x["value"])["category"]

    num_transactions = int(len(df))

    insights: List[str] = []
    if total_income > 0 and total_expenses > 0:
        food_spend = next(
            (c["value"] for c in pie_data if c["category"] == "Food & Dining"), 0.0
        )
        if food_spend > 0:
            food_ratio = food_spend / total_income * 100
            insights.append(f"You spent {food_ratio:.1f}% of your income on food & dining.")

        transport_spend = next(
            (c["value"] for c in pie_data if c["category"] == "Transport"), 0.0
        )
        if transport_spend > 0:
            insights.append("Your transportation spending is a noticeable part of your monthly expenses.")

        if net_balance < 0:
            insights.append("Your expenses are higher than your income. Consider reducing discretionary spending.")
        else:
            insights.append("You are currently spending less than you earn, which is a healthy financial sign.")

    if not insights:
        insights.append("Upload more complete data to unlock deeper spending insights.")

    result = {
        "summary": {
            "total_income": total_income,
            "total_expenses": total_expenses,
            "net_balance": net_balance,
            "largest_category": largest_category,
            "num_transactions": num_transactions,
        },
        "charts": {
            "spending_by_category": pie_data,
            "spending_over_time": line_data_records,
            "top_merchants": merchants,
        },
        "transactions": df[["date", "description", "amount", "type", "category"]]
        .assign(date=lambda d: d["date"].dt.strftime("%Y-%m-%d"))
        .to_dict(orient="records"),
        "insights": insights,
    }

    return _sanitize(result)