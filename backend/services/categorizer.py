"""
Keyword-based transaction categorizer.
Maps description keywords → spending categories.
"""

CATEGORY_RULES = {
    "Income": [
        "salary", "payroll", "deposit", "income", "revenue", "freelance",
        "transfer in", "refund", "cashback", "bonus", "dividend",
    ],
    "Food & Dining": [
        "starbucks", "mcdonald", "burger", "kfc", "pizza", "subway", "restaurant",
        "cafe", "coffee", "doordash", "ubereats", "grubhub", "chipotle",
        "domino", "taco", "sushi", "bakery", "grocery", "supermarket", "food",
    ],
    "Transport": [
        "uber", "lyft", "taxi", "metro", "bus", "train", "parking",
        "fuel", "gas station", "toll", "shell", "bp", "exxon", "chevron",
    ],
    "Shopping": [
        "amazon", "ebay", "walmart", "target", "costco", "bestbuy",
        "apple store", "nike", "zara", "h&m", "asos", "shop",
    ],
    "Entertainment": [
        "netflix", "spotify", "hulu", "disney", "youtube", "twitch",
        "cinema", "movie", "game", "steam", "playstation", "xbox",
    ],
    "Health": [
        "pharmacy", "hospital", "clinic", "doctor", "gym", "fitness",
        "cvs", "walgreens", "dental", "medical", "health",
    ],
    "Utilities": [
        "electric", "water", "gas bill", "internet", "phone", "cable",
        "electricity", "utility", "broadband", "mobile",
    ],
    "Travel": [
        "hotel", "airbnb", "flight", "airline", "booking", "expedia",
        "airfare", "motel", "resort", "trip", "vacation",
    ],
    "Education": [
        "tuition", "course", "udemy", "coursera", "school", "college",
        "university", "book", "library",
    ],
}

DEFAULT_CATEGORY = "Other"


def categorize(description: str) -> str:
    """Return the spending category for a given transaction description."""
    desc_lower = description.lower()
    for category, keywords in CATEGORY_RULES.items():
        for keyword in keywords:
            if keyword in desc_lower:
                return category
    return DEFAULT_CATEGORY
