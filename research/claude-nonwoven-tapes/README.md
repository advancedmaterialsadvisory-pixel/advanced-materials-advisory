# Tissue and nonwoven tapes: independent research

Compared with ChatGPT checkpoint 03 (260 rows). Nothing is published; the website needs Darek's approval.

- **102 additional grades** (71 double-sided, 31 single-sided); 12 are marked `check`.
- **156 field proposals** on 89 existing grades.
- Second round on 2027-01-02: the 27 `check` grades and other open points were researched again. See `resolutions.csv`. Nine grades were removed: eight are woven, one is a PP film tape.
- Files: `claude-nonwoven-tapes.json`, `additions.csv`, `field-proposals.csv`, `resolutions.csv`.
- Peel units are kept as published (N/20 mm, N/25 mm, N/cm, oz/in). Methods differ, so do not compare them directly.
- `group` separates industrial, harness, conductive and medical tapes.
- Many values come from brochures, not from individual data sheets.

## Additions by brand

| Brand | Grades |
|---|---|
| tesa | 20 |
| Nitto | 18 |
| 3M | 10 |
| Avery Dennison | 10 |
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

## Second round decisions

| Brand | Grade | Decision | Finding | Source |
|---|---|---|---|---|
| tesa | 60252 | exclude | tesa product page: backing "conductive woven". Not a nonwoven tape. | https://www.tesa.com/en/industry/tesa-60252.html |
| tesa | 60253 | exclude | tesa product page: backing "conductive woven". Not a nonwoven tape. | https://www.tesa.com/en/industry/tesa-60253.html |
| tesa | 60254 | exclude | tesa product page: backing "conductive woven". Not a nonwoven tape. | https://www.tesa.com/en/industry/tesa-60254.html |
| tesa | 60255 | exclude | tesa product page: backing "conductive woven". Not a nonwoven tape. | https://www.tesa.com/en-gb/industry/tesa-60255.html |
| tesa | 60256 | exclude | tesa product page: backing "conductive woven". Not a nonwoven tape. | https://www.tesa.com/en-us/industry/tesa-60256.html |
| tesa | 60257 | exclude | tesa product page: backing "conductive woven". Not a nonwoven tape. | https://www.tesa.com/en-gb/industry/tesa-60257.html |
| tesa | 60381 | exclude | tesa product page: backing "conductive woven". Not a nonwoven tape. | https://www.tesa.com/en/industry/tesa-60381.html |
| tesa | 60384 | exclude | tesa product page: backing "conductive woven". Not a nonwoven tape. | https://www.tesa.com/en/industry/tesa-60384.html |
| tesa | 60261 | release | Product page: conductive non-woven. Own peel values replace the series value. | https://www.tesa.com/en/industry/tesa-60261.html |
| tesa | 60380 | release | Product page: conductive non-woven. Own peel values replace the series value. | https://www.tesa.com/en/industry/tesa-60380.html |
| 3M | 56215 | release | Own data sheet found. The 9.3 / 8.7 difference is 180° against 90°. | https://multimedia.3m.com/mws/media/2522840O/3m-double-coated-tissue-tape-56215.pdf?fn=3M-Double-Coated-Tissue-Tape-56215.pdf |
| 3M | 99786 | hold | No current data sheet for plain 99786. 3M has separate sheets for 99786NP (180° on steel 5.9 N/cm) and 99786+ (9.2 N/cm). Do not combine their values. | https://multimedia.3m.com/mws/media/2366049O/3M-Double-Coated-Tape-99786NP.pdf?pif=000299 |
| Solventum | 2476P | release | Own information sheet: PET spunlace, silicone adhesive on one side. | https://assets.solventum.com/is/content/mmmspinco/msd-medtech-medical-silicone-tape-2476p-tis-en_gblpdf |
| Scapa | 3510A | hold | Product page: single coated, rubber, 0.55 mm, non-woven. Fibre conflict: "polyester" in the title, "Nylon" in the table. Can go in as "nonwoven, fibre unspecified". | https://scapaindustrial.com/products/product-details/details/3510A |
| Avery Dennison | FT 0411 | exclude | Product page: single coated, 100 µm PP film. My reading of the selector was wrong. | https://tapes.averydennison.com/na/en/home/product-selector/ft-0411-single-coated.html |
| Avery Dennison | FT 0418 | hold | Only source is the same selector row as FT 0411, which proved wrong. | https://tapes.averydennison.com/content/dam/averydennison/pt/doc/pt-electronics-product-line-selector.pdf |
| Avery Dennison | FT 7515 | release | Own data sheet says tissue, 153 µm. Only the relation to FT 7515L stays open. | https://tapes.averydennison.com/content/dam/averydennison/pt/products/tds/FT-7515-datasheet.pdf |
| Avery Dennison | FT 7700N | hold | Brochure only; 120 and 150 µm versions; relation to FT 7700 unknown. | https://label.averydennison.com/content/dam/averydennison/lpm-responsive/asia-pacific/en-sa/documents/products/select-solutions/select-solutions-portfolio/po/sthasia/po-select-solutions-tapes-core-sthasia-2019-1.pdf |
| Coroplast | 8971 ST | release | Coroplast brochure: rPET non-woven laminate, 0.7 mm, 3.6 N/cm on steel, class 105 (CTM 312). | https://images.nuernbergmesse.de/files/46905186-f342-07a1-7b81-3ebc949dbc37.pdf |
| Coroplast | 8750 S | hold | Same printed values as 8750 in the brochure. Possible variant; not proven. | https://images.nuernbergmesse.de/files/46905186-f342-07a1-7b81-3ebc949dbc37.pdf |
| Coroplast | 8550 LT | hold | 0.25 / 0.55 mm is printed as a sleeve thickness, so there is no single tape thickness. Classify with sleeves. | https://images.nuernbergmesse.de/files/46905186-f342-07a1-7b81-3ebc949dbc37.pdf |
| certoplast | 5996 | hold | PET fleece and UV acrylic confirmed; page gives neither thickness nor number of coated sides. | https://certoplast.com/en/products/fleece-tapes/certoplast-5996/ |
| certoplast | 5997 | hold | Same gap as 5996. | https://certoplast.com/en/products/fleece-tapes/certoplast-5997/ |
| HellermannTyton | HelaTape Protect 300 | hold | Page contradicts itself: synthetic rubber in the text, acrylate in the table. Can go in with adhesive empty. | https://www.hellermanntyton.com/products/electrical-tapes/htape-protect300/712-10001 |
| Nitto | M-5205 | hold | Heat-activated. Keep out of pressure-sensitive comparisons. | https://www.nitto.com/kr/ko/products/double/ |
| Saint-Gobain | 7110 | hold | Three thicknesses (60, 92, 152 µm) in one catalogue row; no data sheet found. | https://www.tapesolutions.saint-gobain.com/sites/hps-mac3-composites-tapesolutions/files/assetbank_media/H-old-General-Catalog-EU-BRO-1737301.pdf |
| tesa | 61638 | hold | PCR PET fleece and 260 µm are printed for this number, but only in a sustainability table; no product page found. Can go in with this note. | https://www.tesa.com/en-us/files/download/11113231,0,23-tesa-wire-harnessing-solutions-web-layout-v2-2.pdf |
| Coroplast | 875 X | release | Single-sided, PET fleece, 250 µm, acrylic, 125 °C. Subtitle, carrier bullet and comparison table all say fleece; one bullet says film and looks like text from the film tape 1335 XE. No peel or test method published. | https://www.coroplast-tape.com/en/adhesive-tape-for-cable-fixation/coroplast-875-x/ |
| Solventum | 9917 | hold field | Product page: overall thickness 0.3 mm, liner not mentioned. The selection guide gives 330 µm. Grade can go in; keep thickness empty or show both. | https://www.solventum.com/en-us/home/v/v000176405/ |
| Cactus | H248B | release | IPG data sheet: tissue, 130 µm without liner, 2.2 kg/25 mm on steel (PSTC-101, dwell not stated), -30 to +100 °C. | https://de.itape.com/wp-content/uploads/2023/01/DBL_H248B_TDS.pdf |
| Cactus | Y247B | release | Cactus 2016 brochure: tissue, solvent acrylic, 6.3 mil (160 µm). | https://de.itape.com/wp-content/uploads/2022/12/CACTUS-BR-2016.pdf |
| Cactus | P248E | add values | IPG data sheet: black tissue, 110 µm without liner, 1.5 kg/25 mm on steel (PSTC-3, dwell not stated), shear >24 h at 1 kg (PSTC-7), -20 to +80 °C. | https://www.itape.com/wp-content/uploads/2023/01/DBL_P248E_TDS.pdf |
| Cactus | F241 | hold carrier | Listed on the page "Premium Double Sided Tissue Tapes", but that page also lists nonwoven carriers and leaves this cell empty. Can go in as "tissue / nonwoven, not stated".  | https://en.vhimark.com.tw/products_detail/132.htm |
| Cactus | F248 | hold carrier | Listed on the page "Premium Double Sided Tissue Tapes", but that page also lists nonwoven carriers and leaves this cell empty. Can go in as "tissue / nonwoven, not stated".  | https://en.vhimark.com.tw/products_detail/132.htm |
| Cactus | F247P | hold carrier | Listed on the page "Premium Double Sided Tissue Tapes", but that page also lists nonwoven carriers and leaves this cell empty. Can go in as "tissue / nonwoven, not stated".  | https://en.vhimark.com.tw/products_detail/132.htm |
| Cactus | P247B | hold carrier | Listed on the page "Premium Double Sided Tissue Tapes", but that page also lists nonwoven carriers and leaves this cell empty. Can go in as "tissue / nonwoven, not stated".  | https://en.vhimark.com.tw/products_detail/132.htm |
| Cactus | S247B | hold carrier | Listed on the page "Premium Double Sided Tissue Tapes", but that page also lists nonwoven carriers and leaves this cell empty. Can go in as "tissue / nonwoven, not stated".  | https://en.vhimark.com.tw/products_detail/132.htm |
| Cactus | P246 | hold carrier | Listed on the page "Premium Double Sided Tissue Tapes", but that page also lists nonwoven carriers and leaves this cell empty. Can go in as "tissue / nonwoven, not stated". The brochure has P246M (160 µm, tissue); not proven to be the same. | https://en.vhimark.com.tw/products_detail/132.htm |
| tesa | 60371 and 60372 | new | Product pages: conductive non-woven, 30 and 50 µm, short-term 200 °C. | https://www.tesa.com/en-gb/industry/tesa-60371.html |
| tesa | 60374 | hold | Conflict: product page says woven, the converter assortment (Feb 2023) says non-woven. | https://www.tesa.com/en/industry/tesa-60374.html |

## Questions from the checkpoints (first round)

Where a row differs from the second round above, the second round counts.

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
