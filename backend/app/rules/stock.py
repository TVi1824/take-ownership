"""Stock validation rules."""


class StockError(Exception):
    pass


def validate_purchase(stock: int, quantity: int) -> None:
    """Raise StockError if the purchase is not allowed.

    Rules:
    - Cannot buy a sold-out product (stock == 0).
    - Cannot buy more than available stock.
    - Quantity must be at least 1.
    """
    if quantity < 1:
        raise StockError("Quantity must be at least 1.")
    if stock == 0:
        raise StockError("This product is sold out.")
    if quantity > stock:
        raise StockError(f"Only {stock} unit(s) in stock.")


def is_available(stock: int) -> bool:
    """Return True if the product can be purchased."""
    return stock > 0
