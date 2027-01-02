# Tissue and nonwoven tapes: independent research

Compared with ChatGPT checkpoint 03 (260 rows). Nothing is published; the website needs Darek's approval.

- **109 additional grades** (78 double-sided, 31 single-sided); 27 are marked `check`.
- **137 field proposals** on 85 existing grades: 126 fill an empty field, 11 differ from the checkpoint value.
- Files: `claude-nonwoven-tapes.json`, `additions.csv`, `field-proposals.csv`.
- Peel units are kept as published (N/20 mm, N/25 mm, N/cm, oz/in). Methods differ, so do not compare them directly.
- `group` separates industrial, harness, conductive and medical tapes.
- Many values come from brochures, not from individual data sheets.

## Additions by brand

| Brand | Grades |
|---|---|
| tesa | 26 |
| Nitto | 18 |
| Avery Dennison | 11 |
| 3M | 10 |
| Coroplast | 8 |
| Saint-Gobain | 7 |
| Scapa | 7 |
| Solventum | 6 |
| Lohmann | 4 |
| IPG | 3 |
| Teraoka | 2 |
| ORAFOL | 2 |
| certoplast | 2 |
| Echotape | 1 |
| HellermannTyton | 1 |
| Sekisui | 1 |

## Questions from the checkpoints

| Topic | Finding | Source |
|---|---|---|
| FT B2391 (film correction) | You are right: 1700 N/m is ABS. I read the data sheet again. Please correct it in the draft; my Round 3 file is corrected too. | https://tapes.averydennison.com/content/dam/averydennison/pt/products/tds/FT-B2391-datasheet.pdf |
| 3M 9738 / 9738R | Both have a nonwoven tissue carrier and 109.2 µm. R is red and has lower adhesion to steel (50 against 60 oz/in). Keep as linked variants with their own values. 9737 and 9737R have a polyester carrier: exclude. | https://multimedia.3m.com/mws/media/489359O/3m-tm-double-coated-tapes-9737-9737r-9738-9738r.pdf |
| Solventum 9907 variants | 9907W and 9907HTW are different tapes: adhesive M2, 10 mil against A1, 11 mil. 9907T has the same values as 9907W but is tan: alias of 9907W. | https://assets.solventum.com/is/content/mmmspinco/product-selection-guide-cmyk-ms-mt-en-uspdf |
| tesa 88642 / 88644 | Both confirmed as nonwoven in their own data sheets, 120 and 160 µm. Values are in the fills. | https://www.tesa.com/en/files/download/11187436,3,medium-11187436.pdf |
| Teraoka 7570 | Current product page and the August 2025 catalogue both give 24.50 N/25 mm. Use it; drop 25.50 to a note. | https://www.teraokatape.co.jp/products/7570/ |
| Teraoka 7220 / 7221, 751 / 7511 | Same thickness, adhesive and peel in the catalogue (751B and 7511: 9.00). Keep as aliases until a data sheet shows a difference. | https://www.teraokatape.co.jp/wp-content/uploads/2025/09/%E7%B2%98%E7%9D%80%E3%83%86%E3%83%BC%E3%83%97%E7%B7%8F%E5%90%88%E3%82%AB%E3%82%BF%E3%83%AD%E3%82%B0202508.pdf |
| Cactus merged cells | The page text does not show which cells are merged. Carrier and adhesive are printed for A247, H247 and P248E, and carrier only for L245 and H249B. For F241, F248, F247P, H248B, P247B, S247B, Y247B and P246 the carrier is an inference from H247 (tissue). Mark these as check. | https://en.vhimark.com.tw/products_detail/132.htm |
| Cactus P248E / H248B | IPG sells the same numbers with the same thickness (110 and 130 µm) and has Cactus-branded brochures. Count once, name both brands. IPG gives 22.0 N/25 mm for H248B and 1.5 kg/25 mm for P248E on steel. | https://www.itape.com/wp-content/uploads/brochures/en/double-coated_brochure.pdf |
| Nitto 5000NSU | Nitto states that it is identical to 5000NS in appearance and properties: alias. | https://www.nitto.com/jp/ja/others/products/file/datasheet/NJ_No.5000NS_JA.pdf |
| Avery FT 7512L | Another source for tissue: the Asia brochure lists it as tissue, 120 µm, as does the data sheet (230 µm less 110 µm liner). Only the product page says PP. Probably tissue, but keep on hold until Avery confirms. | https://label.averydennison.com/content/dam/averydennison/lpm-responsive/asia-pacific/en-sa/documents/products/select-solutions/select-solutions-portfolio/po/sthasia/po-select-solutions-tapes-core-sthasia-2019-1.pdf |
| Coroplast 875 X | Not resolved. It is not in the Coroplast brochure I read, and I found no other Coroplast source. | https://images.nuernbergmesse.de/files/46905186-f342-07a1-7b81-3ebc949dbc37.pdf |
| ORABOND 1360 | Exclude: rayon fabric, so woven. | https://orafol.com/en/europe/products/orabond-1360 |
| certoplast 529, Coroplast 833/834 MPX, tesa 51036 PV76/PV78 | Exclude or classify separately: cloth laminated with fleece. | https://certoplast.com/en/?p=3974 |
| tesa 51608 PV6/PV8/PV9, 51618 PV5 | Sleeves: exclude, as in your scope. | https://www.tesa.com/en-us/files/download/11113231,0,23-tesa-wire-harnessing-solutions-web-layout-v2-2.pdf |
| 3M "-6348CT" and "-1018DCX" (Japan) | The prefix is cut off in the two Japanese guides. The first is 90 µm and probably CT6348. Hold both until the full number is confirmed. | https://multimedia.3m.com/mws/media/1133658O/3m-thin-bonding-tape-selection-guide.pdf?fn=ISD-260-I.pdf |
| tesa 51609 | Same as 51608 for automatic applicators: alias. | https://www.tesa.com/en-in/files/download/1151597,0,tesa-wire-harnessing-solutions.pdf |

## Coverage

| Brand | What was read |
|---|---|
| Nitto | Japanese and European catalogues; Korean and Chinese web lists. The Chinese list hides 25 further products. |
| Teraoka | August 2025 catalogue. |
| 3M | English brochure, two Japanese guides, two Korean brochures. |
| tesa | Double-sided folder, converter assortment 2025, electronics assortment 2021, three harness brochures. The 2026 US converter catalogue could not be opened. |
| Avery Dennison | Two Asia brochures, electronics selector, FT 7515 sheet. No medical nonwovens checked. |
| ORAFOL | Industrial tapes brochure. |
| Coroplast | Full trade fair brochure. |
| certoplast | Product pages; no data sheets are public. |
| Scapa | Double-sided guide and harness brochure. |
| Solventum | US selection guide. |
| Lohmann | Two portfolios. |
| Saint-Gobain, IPG, Echotape, HellermannTyton | One source each. New brands compared with checkpoint 03. |
| Mactac | Selector shows no tissue or nonwoven tape. |
| Not read | DIC, Lintec, KGK, PROTAPE, Crown, ACHEM, Gergonne, Gerband, Advance, Shurtape, Maxell: I did not check your rows for these. ATP: catalogue contents not accessible. Nichiban and most Chinese makers: no usable manufacturer source found. |
