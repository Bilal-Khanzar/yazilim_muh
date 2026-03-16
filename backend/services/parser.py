"""
Pandas-based bank statement parser.
Handles CSV and Excel (.xlsx) files.
Normalizes columns: date, description, amount.
"""

import io
import pandas as pd
from typing import BinaryIO


# Possible column name variations to look for
DATE_ALIASES = ["date", "transaction date", "trans date", "posted date", "value date"]
DESC_ALIASES = [
    "description", "merchant", "payee", "memo", "details",
    "transaction description", "name", "narrative",
]
AMOUNT_ALIASES = [
    "amount", "debit/credit", "transaction amount", "value",
    "credit", "debit", "sum", "total",
]


def _find_column(columns: list[str], aliases: list[str]) -> str | None:
    """Return the first column name that matches any alias (case-insensitive)."""
    cols_lower = {c.lower(): c for c in columns}
    for alias in aliases:
        if alias in cols_lower:
            return cols_lower[alias]
    return None


def parse_statement(file_bytes: bytes, filename: str) -> pd.DataFrame:
    """
    Parse a CSV or XLSX bank statement into a normalised DataFrame
    with columns: date, description, amount.
    """
    if filename.endswith(".csv"):
        df = pd.read_csv(io.BytesIO(file_bytes))
    elif filename.endswith((".xlsx", ".xls")):
        df = pd.read_excel(io.BytesIO(file_bytes))
    else:
        raise ValueError(f"Unsupported file type: {filename}")

    # Strip whitespace from column names
    df.columns = [str(c).strip() for c in df.columns]
    cols = list(df.columns)

    # Resolve column names
    date_col = _find_column(cols, DATE_ALIASES)
    desc_col = _find_column(cols, DESC_ALIASES)
    amount_col = _find_column(cols, AMOUNT_ALIASES)

    # Fallback: use positional columns if standard names not found
    if date_col is None and len(cols) > 0:
        date_col = cols[0]
    if desc_col is None and len(cols) > 1:
        desc_col = cols[1]
    if amount_col is None and len(cols) > 2:
        amount_col = cols[2]

    # Build clean DataFrame
    df_clean = pd.DataFrame()
    df_clean["date"] = pd.to_datetime(df[date_col], infer_datetime_format=True, errors="coerce")
    df_clean["description"] = df[desc_col].astype(str).str.strip()
    df_clean["amount"] = pd.to_numeric(df[amount_col], errors="coerce")

    # Drop rows with missing critical values
    df_clean = df_clean.dropna(subset=["date", "amount"])
    df_clean = df_clean.sort_values("date").reset_index(drop=True)

    return df_clean
