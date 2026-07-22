#!/usr/bin/env python3
"""Build API-compatible year snapshots for the static Vercel frontend.

The Flask service remains the source of truth. These snapshots keep the public
core loop working when the optional API host is unavailable.
"""

from __future__ import annotations

import importlib
import json
import shutil
import sys
import types
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
APP_ROOT = ROOT / "backend" / "app"
OUTPUT_ROOT = ROOT / "frontend" / "public" / "data" / "years"
SIGNIFICANCES = (
    "birthday",
    "anniversary",
    "wedding",
    "graduation",
    "retirement",
    "memorial",
    "gift",
    "other",
)


def load_services():
    """Load service modules without importing Flask from app/__init__.py."""
    app_package = types.ModuleType("app")
    app_package.__path__ = [str(APP_ROOT)]
    services_package = types.ModuleType("app.services")
    services_package.__path__ = [str(APP_ROOT / "services")]
    sys.modules["app"] = app_package
    sys.modules["app.services"] = services_package

    vintage = importlib.import_module("app.services.vintage_service")
    recommendation = importlib.import_module("app.services.recommendation")
    return vintage, recommendation


def normalize_visible_copy(value):
    """Remove characters banned on public surfaces without changing meaning."""
    if isinstance(value, str):
        return value.replace("\u2014", ",").replace("\u2013", "-")
    if isinstance(value, list):
        return [normalize_visible_copy(item) for item in value]
    if isinstance(value, dict):
        return {key: normalize_visible_copy(item) for key, item in value.items()}
    return value


def main() -> None:
    vintage, recommendation = load_services()
    year_range = vintage.get_year_range()
    staging = OUTPUT_ROOT.with_name("years-staging")
    if staging.exists():
        shutil.rmtree(staging)
    staging.mkdir(parents=True)

    manifest = {
        "minYear": year_range["min_year"],
        "maxYear": year_range["max_year"],
        "source": "curated vintage charts and critic consensus",
        "curated": "2026-02-17",
    }

    for year in range(year_range["min_year"], year_range["max_year"] + 1):
        payload = {
            "year": year,
            "regions": vintage.get_regions_geojson_with_vintage(year),
            "report": vintage.get_year_report(year),
            "recommendations": {
                significance: recommendation.recommend(year, significance)
                for significance in SIGNIFICANCES
            },
        }
        (staging / f"{year}.json").write_text(
            json.dumps(normalize_visible_copy(payload), separators=(",", ":")),
            encoding="utf-8",
        )

    (staging / "manifest.json").write_text(
        json.dumps(manifest, separators=(",", ":")), encoding="utf-8"
    )
    if OUTPUT_ROOT.exists():
        shutil.rmtree(OUTPUT_ROOT)
    staging.rename(OUTPUT_ROOT)
    print(f"Wrote {year_range['max_year'] - year_range['min_year'] + 1} year snapshots to {OUTPUT_ROOT}")


if __name__ == "__main__":
    main()
