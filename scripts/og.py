"""Sosyal paylaşım görselini (1200×630) sitenin kendi hero bölümünden üretir. Önce `npm start` çalışmalı."""
from pathlib import Path
from playwright.sync_api import sync_playwright
out = Path(__file__).resolve().parent.parent / "src/static/images/og-medinova.jpg"
with sync_playwright() as p:
    b = p.chromium.launch(); page = b.new_page(viewport={"width": 1200, "height": 630}, reduced_motion="reduce")
    page.goto("http://localhost:4173/", wait_until="networkidle")
    page.add_style_tag(content=".site-header,.hero .btn{display:none!important}.hero-row{min-height:630px!important}")
    page.screenshot(path=str(out), type="jpeg", quality=84); b.close()
