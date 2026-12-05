"""Tests for the shipping fee rules."""
import pytest
from backend.app.rules.shipping import (
    FREE_SHIPPING_THRESHOLD,
    SHIPPING_FEE,
    calculate_shipping,
    calculate_total,
)


class TestCalculateShipping:
    def test_free_at_threshold(self):
        assert calculate_shipping(FREE_SHIPPING_THRESHOLD) == 0

    def test_free_above_threshold(self):
        assert calculate_shipping(600_000) == 0
        assert calculate_shipping(1_000_000) == 0

    def test_fee_below_threshold(self):
        assert calculate_shipping(499_999) == SHIPPING_FEE
        assert calculate_shipping(100_000) == SHIPPING_FEE
        assert calculate_shipping(0) == SHIPPING_FEE

    def test_fee_exactly_one_below_threshold(self):
        assert calculate_shipping(FREE_SHIPPING_THRESHOLD - 1) == SHIPPING_FEE


class TestCalculateTotal:
    def test_total_with_shipping(self):
        result = calculate_total(200_000)
        assert result["subtotal"] == 200_000
        assert result["shipping_fee"] == SHIPPING_FEE
        assert result["total"] == 200_000 + SHIPPING_FEE

    def test_total_free_shipping(self):
        result = calculate_total(500_000)
        assert result["subtotal"] == 500_000
        assert result["shipping_fee"] == 0
        assert result["total"] == 500_000

    def test_total_zero_subtotal(self):
        result = calculate_total(0)
        assert result["shipping_fee"] == SHIPPING_FEE
        assert result["total"] == SHIPPING_FEE
