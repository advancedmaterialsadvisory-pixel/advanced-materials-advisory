# Thermal tapes, pads and insulating sheets: independent research

Compared with ChatGPT checkpoint 01 (164 records). Nothing is published; the website needs Darek's approval.

- **167 additional records**: 154 conductive, 13 insulating; 26 marked `check`.
- **56 corrections or filled fields** on 20 checkpoint records.
- Files: `claude-thermal-tapes-pads.json`, `additions.csv`, `corrections.csv`.
- Most values come from the text of catalogues. Tables in PDF files can lose their column order, so check a sample before release.
- tesa, Lohmann and some Boyd numbers are one order number per thickness. `family` groups them for tesa and Lohmann; merge the Boyd ones only if Boyd confirms the same formulation.
- `thicknessIsRange` says whether two thickness values mean a range or two fixed thicknesses.

## Additions by brand

| Brand | Records |
|---|---|
| Boyd | 43 |
| T-Global | 36 |
| Kerafol | 33 |
| Saint-Gobain | 13 |
| Denka | 12 |
| tesa | 10 |
| Lohmann | 10 |
| 3M | 3 |
| Alkegen | 3 |
| Henkel Bergquist | 2 |
| Dexerials | 2 |

## Comparison rules I recommend

1. Conductivity is comparable only with the same method. tesa 58394 is 0.7 W/mK by ASTM D5470 and 1.3 by ISO 22007-2; Fujipoly GR80B is 8 by Hot Disk and 13 by modified ASTM D5470.
2. Impedance needs the same unit and a stated pressure. Kerafol gives K/W for a 4 cm² sample and Denka for a TO-3 part. Neither can be compared with °C·in²/W.
3. Graphite and copper spreaders need a group of their own, because their in-plane value is not a through-plane value.
4. Natural tack is not an adhesive. Keep the groups: transfer tape, tape with carrier, tacky pad, non-tacky pad, optional PSA, not stated.
5. Insulating: compare conductivity only at the same mean temperature. Fire or runaway tests are not conductivity values.

## Holds and exclusions

- Avery Dennison: its thermal interface brochure shows transfer tapes that bond pads (FT 1123, HPA 1905, FT 1165). It gives no thermal conductivity. Do not list them as thermally conductive.
- GORE Battery Insulation: about 0.05 W/mK at 500 °C, but the maker calls it a development product. Hold.
- 3M Thermal Barrier 5000: has an open time and a tack-free time, so it is dispensed. Out of scope.
- Dexerials EX10000K3: discontinued. Exclude.
- LG Nexula: the product page gives no values.
- Not researched: Wakefield, Momentive, Wacker, Aerolam, DEI.

## First-release selection (2 January 2027)

Files: `first-release.json`, `first-release.csv`, `first-release-held.csv`. Proposal only, not published. Counts and review notes are in issue #19.

A row is included only if it has a source sheet or page from the manufacturer, a numeric conductivity, a thickness and no open conflict. Tapes also need a stated adhesive construction. Everything else is in the held file with its reason.

- `family` joins order numbers that differ only in thickness. Count products by brand and `family`, not by row.
- `tier` says whether the source states the conductivity test method. Rows without a method may be shown with that label, but not ranked by conductivity.
- `conductivityGroup`: rank or compare only inside one group. For insulating products, also compare only at the same temperature (given in `conductivityMethod` or `note`).
- `attachmentGroup` keeps natural tack apart from PSA. `not stated` means exactly that.
- `conductivityText` holds the published range. In that case the number is the highest (least favourable) value.
- `thicknessFromOnly`: the maker prints only the minimum thickness.
- For heat spreaders `thermalConductivityWmK` is through the thickness and `inPlaneConductivityWmK` is along the sheet.
