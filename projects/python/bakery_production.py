"""
La Espiga Bakery — Daily Batch Ingredient & Profit Costing Engine (Python 3)
Calculates total raw ingredients (flour, butter, sugar, eggs), batch production cost,
retail revenue, and gross profit margin across daily artisan bakery runs.
"""
from dataclasses import dataclass
from typing import Dict, List


@dataclass(frozen=True)
class BakeryRecipe:
    name: str
    retail_price: float
    flour_g: float
    butter_g: float
    sugar_g: float
    eggs: float
    unit_cost: float


RECIPES: Dict[str, BakeryRecipe] = {
    "concha": BakeryRecipe("Concha Sweet Bread", 2.75, 75, 22, 28, 0.5, 0.68),
    "croissant": BakeryRecipe("Butter Croissant", 3.95, 65, 42, 12, 0.25, 1.15),
    "sourdough": BakeryRecipe("Country Sourdough Loaf", 7.50, 480, 0, 5, 0.0, 1.85),
    "tres_leches": BakeryRecipe("Tres Leches Cake (8-in)", 42.00, 260, 90, 220, 5.0, 11.40),
}


def plan_daily_batch(quantities: Dict[str, int]) -> Dict[str, float]:
    """Compute ingredient requirements and financials for a morning bake schedule."""
    totals = {
        "units": 0,
        "flour_kg": 0.0,
        "butter_kg": 0.0,
        "sugar_kg": 0.0,
        "eggs": 0.0,
        "cost": 0.0,
        "revenue": 0.0,
    }
    for key, qty in quantities.items():
        if qty < 0:
            raise ValueError(f"Quantity cannot be negative for {key}")
        recipe = RECIPES[key]
        totals["units"] += qty
        totals["flour_kg"] += (recipe.flour_g * qty) / 1000.0
        totals["butter_kg"] += (recipe.butter_g * qty) / 1000.0
        totals["sugar_kg"] += (recipe.sugar_g * qty) / 1000.0
        totals["eggs"] += recipe.eggs * qty
        totals["cost"] += recipe.unit_cost * qty
        totals["revenue"] += recipe.retail_price * qty

    totals["profit"] = round(totals["revenue"] - totals["cost"], 2)
    totals["margin_pct"] = round((totals["profit"] / totals["revenue"]) * 100, 1) if totals["revenue"] else 0.0
    for k in ("flour_kg", "butter_kg", "sugar_kg", "cost", "revenue"):
        totals[k] = round(totals[k], 2)
    return totals


if __name__ == "__main__":
    morning_plan = {"concha": 60, "croissant": 40, "sourdough": 18, "tres_leches": 4}
    report = plan_daily_batch(morning_plan)
    assert report["units"] == 122
    assert report["profit"] > 300
    print("=== La Espiga Bakery — Daily Batch Production Summary ===")
    print(f"Total Units Baked : {report['units']}")
    print(f"Ingredients Needed: {report['flour_kg']} kg flour | {report['butter_kg']} kg butter | {report['sugar_kg']} kg sugar | {int(report['eggs'])} eggs")
    print(f"Batch Cost        : ${report['cost']:.2f}")
    print(f"Projected Revenue : ${report['revenue']:.2f}")
    print(f"Projected Profit  : ${report['profit']:.2f} ({report['margin_pct']}% margin)")
