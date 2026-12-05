"""Shipping fee rules.

Rule: free if subtotal >= 500_000 VND, otherwise 30_000 VND.
"""

FREE_SHIPPING_THRESHOLD = 500_000
SHIPPING_FEE = 30_000


def calculate_shipping(subtotal: int) -> int:
    """Return the shipping fee for the given subtotal (VND integers)."""
    if subtotal >= FREE_SHIPPING_THRESHOLD:
        return 0
    return SHIPPING_FEE


def calculate_total(subtotal: int) -> dict:
    """Return a dict with shipping_fee and total for the given subtotal."""
    shipping_fee = calculate_shipping(subtotal)
    return {
        "subtotal": subtotal,
        "shipping_fee": shipping_fee,
        "total": subtotal + shipping_fee,
    }
