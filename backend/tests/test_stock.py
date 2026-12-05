"""Tests for the stock validation rules."""
import pytest
from backend.app.rules.stock import StockError, is_available, validate_purchase


class TestValidatePurchase:
    def test_valid_purchase(self):
        # Should not raise
        validate_purchase(stock=5, quantity=1)
        validate_purchase(stock=5, quantity=5)

    def test_sold_out_raises(self):
        with pytest.raises(StockError, match="sold out"):
            validate_purchase(stock=0, quantity=1)

    def test_quantity_exceeds_stock_raises(self):
        with pytest.raises(StockError, match="Only 2 unit"):
            validate_purchase(stock=2, quantity=3)

    def test_quantity_zero_raises(self):
        with pytest.raises(StockError, match="at least 1"):
            validate_purchase(stock=10, quantity=0)

    def test_quantity_negative_raises(self):
        with pytest.raises(StockError, match="at least 1"):
            validate_purchase(stock=10, quantity=-1)

    def test_exact_stock_quantity_allowed(self):
        # Buying all remaining units is allowed
        validate_purchase(stock=3, quantity=3)


class TestIsAvailable:
    def test_available_when_stock_positive(self):
        assert is_available(1) is True
        assert is_available(100) is True

    def test_not_available_when_zero(self):
        assert is_available(0) is False
