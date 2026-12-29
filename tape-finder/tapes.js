// Tape data for the tape finder. Plain data, no page code, so that an app can reuse it.
//
// Units: thickness mm, peel N/cm (90 degrees, stainless steel, room temperature),
// tensile and shear kPa, temperatures °C, density kg/m³.
// null = the source we read does not give the value. Never fill a gap with a guess.
//
// Peel in N/25mm was divided by 2.5, N/100mm by 10, shear and tensile in N/cm² multiplied by 10.
//
// To add or correct a tape: edit its row and the `checked` date of its source.

export const TYPES = [{ id: 'acrylic-foam', name: 'Acrylic foam tapes (VHB type)' }]

export const BRANDS = [
  { id: '3m', name: '3M', range: 'VHB' },
  { id: 'tesa', name: 'tesa', range: 'ACXplus and other acrylic core tapes' },
  { id: 'nitto', name: 'Nitto', range: 'HYPERJOINT' },
  { id: 'saintgobain', name: 'Saint-Gobain', range: 'Norbond' },
  { id: 'avery', name: 'Avery Dennison', range: 'AFB' },
  { id: 'scapa', name: 'Scapa', range: 'AFT acrylic foam tapes' },
  { id: 'aftc', name: 'AFTC', range: 'SilverTape' },
  { id: 'sekisui', name: 'Sekisui', range: '#5100 series' },
  { id: 'lohmann', name: 'Lohmann', range: 'DuploCOLL' },
  { id: 'hannam', name: 'Hannam Hi-Tech', range: 'HN series' },
]

// `group`: values of the same group are on a similar scale, so their size can be compared roughly.
// `hours` (waiting time before the test) and `angle` (of the peel test) are only given when the
// source states them. A result is only called "close" when both tapes have the same group, hours and angle.
export const METHODS = {
  astm: { group: 'astm', hours: 72, angle: 90, text: 'Based on ASTM D3330 (peel) and D1002 (shear), after 72 hours' },
  astm24: { group: 'astm', hours: 24, angle: 90, text: 'Based on ASTM D3330 (peel) and D1002 (shear), after 24 hours' },
  astmNoTime: { group: 'astm', text: 'Based on ASTM D3330 (peel) and D1002 (shear). The waiting time before the test is not stated' },
  // Some Avery Dennison sheets state 180° peel, while other sheets of the same range state 90°
  // for the same or neighbouring tapes. The values are in line, so they stay in one group,
  // but the different angle keeps a result from being called "close".
  avery180: { group: 'astm', hours: 72, angle: 180, text: 'Based on ASTM D3330 (peel) and D1002 or D897 (shear), after 72 hours. This sheet states 180° peel, other sheets of the range state 90°' },
  avery180day: { group: 'astm', hours: 24, angle: 180, text: 'Based on ASTM D3330 (peel, after 24 hours) and D1002 (shear). This sheet states 180° peel, other sheets of the range state 90°' },
  // This table states no method, but its peel values equal those in tesa's ASTM based
  // technical sheet for every tape that is in both.
  tesaTable: { group: 'astm', text: 'Method not stated, but the values agree with the tesa sheet that is based on ASTM D3330' },
  nitto: { group: 'nitto', hours: 0.5, angle: 90, text: 'Nitto method: peel after 30 minutes, shear after 24 hours at 50 mm/min' },
  jp: { group: 'jp', hours: 72, angle: 90, text: '3M Japan method: after 72 hours, 10 kg roller, 300 mm/min' },
  none: { group: null, text: 'Test method not stated in the source' },
}

// Numbers that the maker itself describes as the same tape with another liner.
// 3M: "(P) or (F) after the product number designates that both a paper and film liner
// product version are available" (VHB technical data) and, for RP+, products of the family
// vary "in thickness and liner type". Other entries in a tape's `aliases` are only for the search.
export const LINER_VERSIONS = [
  { brand: '3m', number: /^(49\d\dF|RP\d\dF)$/, liner: 'film' },
  { brand: '3m', number: /^(59\d\dP|RP\+\d{3}GP)$/, liner: 'paper' },
]

const CHECKED = '2026-12-28'
const M = 'https://multimedia.3m.com/mws/media/'
const src = (title, url, date, method = 'none', checked = CHECKED) => ({ title, url, date, method, checked })
const CHECKED_MORE = '2026-12-29'
const more = (title, url, date, method = 'none') => src(title, url, date, method, CHECKED_MORE)
const SG = 'https://www.tapesolutions.saint-gobain.com/'
const AVERY = 'https://tapes.averydennison.com/content/dam/averydennison/pt/products/tds/'
const SCAPA = 'https://scapaindustrial.com/wp-content/uploads/2025/03/'
const averySheet = (nr, date, method = 'astm', file = `AFB-${nr}-datasheet.pdf`) => more(`Avery Dennison data sheet AFB ${nr}`, AVERY + file, date, method)
const scapaSheet = (nr, method = 'astm24') => more(`Scapa data sheet ${nr}`, `${SCAPA}${nr}-technical-data-en.pdf`, 'March 2025', method)

export const SOURCES = {
  vhb: src('3M VHB Tapes technical data', M + '67100O/3m-vhb-tapes.pdf', 'October 2018', 'astm'),
  special: src('3M VHB Specialty Tapes technical data', M + '1235574O/specialty-tapes-vhb-technical-data-sheet.pdf', 'January 2020', 'astm'),
  special15: src('3M VHB Specialty Tapes technical data (older issue)', M + '1217129O/3m-vhb-tape-specialty-tapes.pdf', 'November 2015', 'astm'),
  guide: src('3M VHB product selection guide', M + '1989867O/01-productselectionguide-vhb-en.pdf', 'no date', 'astm'),
  rp040: src('3M data sheet RP+040GF', M + '2523024O/3m-vhb-tape-rp-040gf.pdf', 'September 2024', 'astm'),
  rp060: src('3M data sheet RP+060GF', M + '2366319O/3m-vhb-tape-rp-060gf.pdf', 'September 2024', 'astm'),
  rp080: src('3M data sheet RP+080GF', M + '2366391O/3m-vhb-tape-rp-080gf.pdf', 'September 2024', 'astm'),
  rp110: src('3M data sheet RP+110GF', M + '2366425O/3m-vhb-tape-rp-110gf.pdf', 'September 2024', 'astm'),
  rp160: src('3M data sheet RP+160GF', M + '2366428O/3m-vhb-tape-rp-160gf.pdf', 'September 2024', 'astm'),
  rpplus: src('3M RP+ series data sheet', M + '2291486O/3m-vhb-tape-rp-plus-series-technical-data-sheet-multilingual.pdf', 'October 2023', 'astm'),
  max060: src('3M data sheet Max-060GF', M + '2595855O/3m-vhb-tape-max-060gf-tds-en-eu.pdf', 'June 2025', 'astm'),
  max110: src('3M data sheet Max-110GF', M + '2595856O/3m-vhb-tape-max-110gf-tds-en-eu.pdf', 'June 2025', 'astm'),
  max160: src('3M data sheet Max-160GF', M + '2595857O/3m-vhb-tape-max-160gf-tds-en-eu.pdf', 'June 2025', 'astm'),
  max230: src('3M data sheet Max-230GF', M + '2596274O/3m-vhb-tape-max-230gf-data-sheet-english-eu.pdf', 'July 2025', 'astm'),
  lvo110: src('3M data sheet LVO-110BF', M + '2523022O/3m-vhb-tape-lvo-110bf.pdf', 'November 2024', 'astm'),
  lvo: src('3M LVO series data sheet', M + '2432425O/3m-vhb-tape-lvo-series-tds-ml.pdf', 'no date read', 'astm'),
  t4655: src('3M data sheet 4655', M + '2523038O/3m-vhb-tape-specialty-tape-4655.pdf', 'September 2024', 'astm'),
  glazing: src('3M Structural Glazing Tapes B23F and G23F', M + '411785O/3m-vhb-structural-glazing-tapes-b23f-and-g23f-technical-data-sheet.pdf', 'August 2014', 'astm'),
  g45: src('3M data sheet Window Tape G45F', M + '2366444O/3m-vhb-window-tape-g45f.pdf', 'September 2024', 'astm'),
  korea: src('3M Korea VHB brochure (Korean)', M + '2270793O/3m-vhb-double-sided-tape-brochure-kr-ver.pdf', '2022'),
  koreaDealer: src('Coretech, 3M dealer in Korea (Korean)', 'https://cttape.co.kr/products/3m-double-sided/vhb', 'no date'),
  c5608: src('3M China data sheet 5608N', 'https://file.globalso.com/file_manage/3550/20260309/5608n-tds-202206.pdf', 'June 2022'),
  gpl160: src('3M China data sheet GPL-160GF', 'https://file.globalso.com/file_manage/3550/20260309/gpl-160-tds.pdf', 'August 2020', 'astm'),
  y4825: src('3M Japan data sheet Y-4825K (Japanese)', M + '1231181O/y4825.pdf', 'September 2024', 'jp'),
  y4180: src('3M Japan data sheet Y-4180 (Japanese)', M + '1231476O/y4180.pdf', 'July 2015', 'jp'),
  y4545: src('3M Japan data sheet Y-4545 (Japanese)', M + '1231109O/4545.pdf', 'January 2010', 'jp'),
  japan: src('3M Japan VHB catalogue (Japanese)', M + '989169O/isd-139-o.pdf', 'June 2019'),
  japanBook: src('3M Japan VHB brand book (Japanese)', M + '1611236O/isd-302-g-vhb.pdf', '2026'),
  tesaTi: src('tesa ACXplus technical information sheet', 'https://www.tesa.com/en-gb/files/download/10493126,13,tesa-acxplus-technical-information-sheet.pdf', 'September 2022', 'astm'),
  tesaRange: src('tesa acrylic foam tape assortment', 'https://www.tesa.com/de-de/files/download/10742409,1,acrylic-foam-tape-assortment.pdf', 'no date', 'tesaTable'),
  tesaRangeAuto: src('tesa acrylic foam tape assortment, automotive', 'https://www.tesa.com/de-de/files/download/10742409,1,acrylic-foam-tape-assortment.pdf', 'no date'),
  tesaAuto: src('tesa ACXplus attachment part assortment', 'https://www.tesa.com/en-gb/files/download/11158627,0,assortment-overview-tesa-acxplus-acrylic-foam-tapes-for-attachment-part-mounting-and-sealing.pdf', 'no date'),
  tesaElectronics: src('tesa solutions for the electronics industry', 'https://www.tesa.com/en/files/download/12224891,0,tesa-solutions-for-the-electronics-industry.pdf', 'March 2025'),
  h7: src('Nitto data sheet H7004, H7008, H7012', 'https://krafab.com/wp-content/uploads/2022/06/NJ_H7004_H7008_H7012_EN.pdf', 'March 2019', 'nitto'),
  h8: src('Nitto data sheet H8004, H8008, H8012', 'https://e-aircraftsupply.com/MSDS/9036NJ_H8004_H8008_H8012_EN%20pds.pdf', 'December 2015', 'nitto'),
  h9: src('Nitto data sheet H9004, H9008, H9012', 'https://www.nitto.cn/cn/zhc/others/products/group/file/datasheet/NJ_H9004_H9008_H9012_EN.pdf', 'March 2019', 'nitto'),
  hJapan: src('HYPERJOINT overview, Nitto group site in Japan (Japanese)', 'https://tape-omakase-navi.com/hyperjoint', 'no date'),
  a7200: more('Saint-Gobain data sheet Norbond A7200', SG + 'de/files/2501/view', 'June 2026', 'astm'),
  a7300: more('Saint-Gobain data sheet Norbond A7300', SG + 'en-gb/files/2511/view', 'June 2026', 'astm'),
  a7300eu: more('Saint-Gobain data sheet Norbond A7300 (European version)', SG + 'de/files/2516/view', 'June 2026', 'astm'),
  a7300m: more('Saint-Gobain data sheet Norbond A7300M', SG + 'en-gb/files/3781/view', 'April 2025', 'astm'),
  a7350: more('Saint-Gobain data sheet Norbond A7350', SG + 'en-gb/files/3776/view', 'April 2025', 'astm'),
  a7400: more('Saint-Gobain data sheet Norbond A7400', SG + 'de/files/2521/view', 'June 2026', 'astm'),
  a7450: more('Saint-Gobain data sheet Norbond A7450', SG + 'de/files/3771/view', 'April 2025', 'astm'),
  a7500: more('Saint-Gobain data sheet Norbond A7500', SG + 'en-gb/files/2531/view', 'June 2026', 'astm'),
  a7600: more('Saint-Gobain data sheet Norbond A7600', SG + 'en-gb/files/3326/view', 'July 2026', 'astm'),
  afbBrochure: more('Avery Dennison AFB portfolio brochure', 'https://tapes.averydennison.com/content/dam/averydennison/pt/doc/industries/ad-public-afb-portfolio-brochure.pdf', 'May 2022'),
  afbGuide: more('Avery Dennison AFB selection guide', 'https://tapes.averydennison.com/content/dam/averydennison/pt/na/en/Literature/Brochures/AFB-Selection-Guide-BRCH-ADPT.pdf', '2014'),
  afb6640G: averySheet('6640G', '2020', 'avery180'),
  afb6660G: averySheet('6660G', '2020', 'avery180'),
  afb6680G: averySheet('6680G', '2020', 'avery180'),
  afb6612G: averySheet('6612G', '2020', 'avery180'),
  afb6650C: averySheet('6650C', '2020', 'avery180'),
  afb6111G: averySheet('6111G', '2020', 'avery180'),
  afb6164G: averySheet('6164G', '2020', 'avery180'),
  afb6164B: averySheet('6164B', '2020', 'avery180'),
  afb6180W: averySheet('6180W', '2020', 'avery180'),
  afb6610G: averySheet('6610G', '2020'),
  afb6140G: averySheet('6140G', '2020'),
  afb6140W: averySheet('6140W', '2020'),
  afb6180G: averySheet('6180G', '2020'),
  afb6115B: averySheet('6115B', '2020'),
  afb6211B: averySheet('6211B', '2020'),
  afb6215B: averySheet('6215B', '2020'),
  afb6264B: averySheet('6264B', '2020'),
  afb6280B: averySheet('6280B', '2020'),
  afb6411W: averySheet('6411W', '2020'),
  afb6610W: averySheet('6610W', '2020', 'astm', 'afb-6610w-datasheet.pdf'),
  afb6111WA: averySheet('6111WA', '2016'),
  afb6111B: averySheet('6111B', 'no date read', 'astm', 'TDS_AFB%206111B%20AD.pdf'),
  afb6164W: more('Avery Dennison data sheet AFB 6164W', 'https://marianinc.com/wp-content/uploads/2024/09/AFB-6164W-datasheet.pdf', 'no date read', 'astm'),
  afb6464WR: averySheet('6464WR', '2016', 'avery180day'),
  afb6311G: averySheet('6311G', '2016', 'avery180day'),
  as1230: scapaSheet('AS1230'),
  as12y0: scapaSheet('AS12Y0'),
  as123k: scapaSheet('AS123K'),
  as127k: scapaSheet('AS127K'),
  as1100: scapaSheet('AS1100'),
  as1130tp: scapaSheet('AS1130TP'),
  as1160: scapaSheet('AS1160'),
  as1170: scapaSheet('AS1170'),
  as11b0: scapaSheet('AS11B0'),
  as11t0: scapaSheet('AS11T0'),
  as1670: scapaSheet('AS1670'),
  as1410: scapaSheet('AS1410-B', 'astm'),
  as1270: more('Scapa product guide. Values from the data sheet AS1270 of May 2025, which is no longer online', 'https://scapaindustrial.com/wp-content/uploads/2025/04/scapa-double-sided-products-guide-en.pdf', 'May 2020', 'astm24'),
  as12t0: more('Scapa product guide. Values from the data sheet AS12T0 of March 2025, which is no longer online', 'https://scapaindustrial.com/wp-content/uploads/2025/04/scapa-double-sided-products-guide-en.pdf', 'May 2020', 'astm24'),
  scapaGuide: more('Scapa double sided product guide', 'https://scapaindustrial.com/wp-content/uploads/2025/04/scapa-double-sided-products-guide-en.pdf', 'May 2020'),
  aftcCore: more('H-O Products, US converter of AFTC tapes, uncoated range', 'https://h-oproducts.com/material-category/acrylic-foam-tapes-aftc/uncoated-acrylic-foam-tape-aftc/', '2026', 'astmNoTime'),
  aftcCoated: more('H-O Products, US converter of AFTC tapes, coated range', 'https://h-oproducts.com/material-category/acrylic-foam-tapes-aftc/coated-acrylic-foam-tape-aftc/', '2026', 'astmNoTime'),
  sekisui: more('Sekisui data sheet double-faced tape, copy at a dealer', 'https://www.wetapestore.com/en/Attachment/DownloadFile?downloadId=99', '2007'),
  lohmann: more('Lohmann flyer window systems', 'https://lohmann-tapes.com/hubfs/Lohmann%20TP/Markets/Smart%20Building/Window%20Systems/Flyer%20Window%20Systems.pdf?hsLang=en', 'December 2025'),
  hn1080: more('Hannam Hi-Tech data sheet HN-1080TP, copy at a dealer', 'https://www.wetapestore.com/en/Attachment/DownloadFile?downloadId=119', 'no date'),
  hn1160: more('WeTapeStore, dealer page for Hannam 1160GT', 'https://www.wetapestore.com/en/hannam-1160gt-acrylic-foam-tape', 'no date'),
}

// Family fields: brand, family, foam (firm | medium | soft | solid | null when not stated),
// surfaces (h = metal, glass; m = ABS, PC, PMMA; l = PP, TPO), and flags:
// notFoam (the maker says it is not a foam tape), clear, flameRetardant, plasticizer (suits soft PVC), pet (film reinforced), automotive,
// region (where it is mainly offered), note.
// Row: [number, thickness, colour, peel, tensile, shear, short °C, long °C, density, other numbers, source]
const family = (props, rows) =>
  rows.map(([number, thickness, colour, peel, tensile, shear, tShort, tLong, density, aliases = [], source = props.source]) => ({
    type: 'acrylic-foam', ...props, source, id: `${props.brand}-${number}`, number, thickness, colour, peel, tensile, shear, tShort, tLong, density, aliases,
  }))
const _ = null

const threeM = [
  ...family({ brand: '3m', family: '4941 family', foam: 'medium', surfaces: 'hm', plasticizer: true, source: 'vhb' }, [
    ['4926', 0.4, 'Grey', 25, 660, 620, 149, 93, 720],
    ['4936', 0.6, 'Grey', 30, 620, 550, 149, 93, 720, ['4936F']],
    ['4919F', 0.6, 'Black', 30, 620, 550, 149, 93, 720],
    ['4941', 1.1, 'Grey', 39, 590, 480, 149, 93, 720, ['4941F']],
    ['4947F', 1.1, 'Black', 39, 590, 480, 149, 93, 720, ['4947']],
    ['4956', 1.6, 'Grey', 39, 550, 480, 149, 93, 720, ['4956F']],
    ['4979F', 1.6, 'Black', 39, 550, 480, 149, 93, 720],
    ['4991', 2.3, 'Grey', 39, 480, 450, 121, 93, 720],
    ['4991B', 2.3, 'Black', 39, 480, 450, 121, 93, 720],
  ]),
  ...family({ brand: '3m', family: '5952 family', foam: 'soft', surfaces: 'hm', source: 'vhb' }, [
    ['5906', 0.15, 'Black', 16, 690, 690, 149, 121, 720],
    ['5907', 0.2, 'Black', 18, 690, 690, 149, 121, 720],
    ['5908', 0.25, 'Black', 21, 690, 690, 149, 121, 720],
    ['5909', 0.3, 'Black', 21, 690, 690, 149, 121, 720],
    ['5915', 0.4, 'Black', 25, 620, 620, 149, 121, 690, ['5915P']],
    ['5915WF', 0.4, 'White', 25, 620, 620, 149, 121, 690],
    ['5925', 0.6, 'Black', 30, 620, 620, 149, 121, 590, ['5925P', '5925F']],
    ['5925WF', 0.6, 'White', 30, 620, 620, 149, 121, 590],
    ['5930', 0.8, 'Black', 33, 620, 590, 149, 121, 590, ['5930P']],
    ['5930WF', 0.8, 'White', 33, 620, 590, 149, 121, 590],
    ['5952', 1.1, 'Black', 39, 620, 550, 149, 121, 590, ['5952P', '5952F']],
    ['5952WF', 1.1, 'White', 39, 620, 550, 149, 121, 590],
    ['5962', 1.6, 'Black', 39, 620, 550, 149, 121, 590, ['5962P']],
    ['5962WF', 1.6, 'White', 39, 620, 550, 149, 121, 590],
  ]),
  ...family({ brand: '3m', family: '5952 family', foam: 'soft', surfaces: 'hm', flameRetardant: true, source: 'vhb' }, [
    ['5958FR', 1.0, 'Black', 35, 690, 690, 149, 93, 800],
  ]),
  ...family({ brand: '3m', family: 'RP family', foam: 'medium', surfaces: 'hm', source: 'vhb' }, [
    ['RP16', 0.4, 'Grey', 21, 660, 620, 121, 93, 720, ['RP16F']],
    ['RP25', 0.6, 'Grey', 30, 620, 550, 121, 93, 720, ['RP25F']],
    ['RP32', 0.8, 'Grey', 32, 590, 520, 121, 93, 720, ['RP32F']],
    ['RP45', 1.1, 'Grey', 35, 590, 480, 121, 93, 720, ['RP45F']],
    ['RP62', 1.6, 'Grey', 35, 550, 480, 121, 93, 720, ['RP62F']],
  ]),
  ...family({ brand: '3m', family: 'RP+ family', foam: null, surfaces: 'hm', source: 'rpplus' }, [
    ['RP+040GF', 0.4, 'Grey', 31, 720, 990, 230, 121, 800, ['RP+040GP', 'RP+040'], 'rp040'],
    ['RP+060GF', 0.6, 'Grey', 36, 790, 890, 230, 121, 770, ['RP+060GP', 'RP+060'], 'rp060'],
    ['RP+080GF', 0.8, 'Grey', 45, 790, 790, 230, 121, 750, ['RP+080GP', 'RP+080'], 'rp080'],
    ['RP+110GF', 1.1, 'Grey', 45, 820, 790, 230, 121, 720, ['RP+110GP', 'RP+110'], 'rp110'],
    ['RP+160GF', 1.6, 'Grey', 56, 750, 680, 230, 121, 705, ['RP+160GP', 'RP+160'], 'rp160'],
    ['RP+230GF', 2.3, 'Grey', _, _, _, 230, 121, 705, ['RP+230GP', 'RP+230']],
  ]),
  ...family({ brand: '3m', family: 'Max family', foam: 'firm', surfaces: 'h', source: 'max110', note: 'Made to be used with the 3M VHB Tape Max Promoter.' }, [
    ['Max-060GF', 0.6, 'Grey', 69, 2200, 3200, 180, 121, 870, ['Max-060'], 'max060'],
    ['Max-110GF', 1.1, 'Grey', 92, 1900, 2700, 180, 121, 850, ['Max-110'], 'max110'],
    ['Max-160GF', 1.6, 'Grey', 111, 1700, 2400, 180, 121, 830, ['Max-160'], 'max160'],
    ['Max-230GF', 2.3, 'Grey', 125, 1600, 1800, 180, 121, 820, ['Max-230'], 'max230'],
  ]),
  ...family({ brand: '3m', family: '4950 family', foam: 'firm', surfaces: 'h', source: 'special' }, [
    ['4914', 0.25, 'White', 23, 900, 900, 149, 93, 800],
    ['4920', 0.4, 'White', 26, 1100, 690, 149, 93, 800],
    ['4929', 0.6, 'Black', 35, 1100, 690, 149, 93, 800],
    ['4930', 0.6, 'White', 35, 1100, 690, 149, 93, 800, ['4930F']],
    ['4949', 1.1, 'Black', 44, 970, 550, 149, 93, 800],
    ['4950', 1.1, 'White', 44, 970, 550, 149, 93, 800],
    ['4955', 2.0, 'White', 35, 660, 480, 204, 149, 800],
    ['4959', 3.0, 'White', 35, 520, 380, 204, 149, 800, ['4959F']],
  ]),
  ...family({ brand: '3m', family: '4945 family', foam: 'firm', surfaces: 'hm', plasticizer: true, source: 'special' }, [
    ['4945', 1.1, 'White', 44, 970, 550, 149, 93, 800, ['4946']],
  ]),
  ...family({ brand: '3m', family: '4910 family (clear)', foam: 'solid', surfaces: 'h', clear: true, source: 'special' }, [
    ['4905', 0.5, 'Clear', 21, 690, 480, 149, 93, 960],
    ['4910', 1.0, 'Clear', 26, 690, 480, 149, 93, 960],
    ['4915', 1.5, 'Clear', 26, 690, 480, 150, 90, 960, [], 'guide'],
  ]),
  ...family({ brand: '3m', family: '4951 family (cold application)', foam: 'medium', surfaces: 'h', source: 'special', note: 'Made to be applied from 0 °C.' }, [
    ['4951', 1.1, 'White', 32, 760, 550, 149, 93, 800],
    ['4943F', 1.1, 'Grey', 35, 590, 480, 149, 93, 720],
    ['4957F', 1.6, 'Grey', 35, 520, 480, 149, 93, 720],
  ]),
  ...family({ brand: '3m', family: 'LSE family', foam: 'soft', surfaces: 'hml', source: 'special', note: 'Made for low surface energy plastics. Can be applied from 0 °C.' }, [
    ['LSE-060WF', 0.6, 'White', 30, 550, 810, 149, 93, 710, ['LSE-060']],
    ['LSE-110WF', 1.1, 'White', 44, 470, 590, 149, 93, 710, ['LSE-110']],
    ['LSE-160WF', 1.6, 'White', 54, 450, 530, 149, 93, 710, ['LSE-160']],
  ]),
  ...family({ brand: '3m', family: '4952 family', foam: null, surfaces: 'hml', source: 'special15', note: 'From an older 3M sheet. Check that it is still supplied in your region.' }, [
    ['4932', 0.6, 'White', 35, 690, 690, 93, 71, 800],
    ['4952', 1.1, 'White', 44, 550, 550, 93, 71, 800],
  ]),
  ...family({ brand: '3m', family: 'GPH family (high heat)', foam: 'medium', surfaces: 'h', source: 'special', note: 'Made for powder coating and paint bake processes.' }, [
    ['GPH-060GF', 0.6, 'Grey', 25, 630, 840, 230, 150, 710, ['GPH-060']],
    ['GPH-110GF', 1.1, 'Grey', 37, 670, 730, 230, 150, 710, ['GPH-110']],
    ['GPH-160GF', 1.6, 'Grey', 34, 720, 570, 230, 150, 710, ['GPH-160']],
  ]),
  ...family({ brand: '3m', family: '4611 family (high heat)', foam: 'firm', surfaces: 'h', source: 'special15' }, [
    ['4646', 0.6, 'Dark grey', 26, 690, 550, 232, 149, 840],
    ['4611', 1.1, 'Dark grey', 32, 620, 450, 232, 149, 840],
    ['4655', 1.6, 'Dark grey', 32, 550, 410, 232, 149, 840, [], 't4655'],
  ]),
  ...family({ brand: '3m', family: '4622 family', foam: 'medium', surfaces: 'hm', source: 'special' }, [
    ['4618', 0.6, 'White', 30, 590, 550, 121, 93, 720],
    ['4622', 1.1, 'White', 35, 480, 450, 121, 93, 720],
    ['4624', 1.6, 'White', 35, 380, 410, 121, 93, 720],
  ]),
  ...family({ brand: '3m', family: 'LVO family (low VOC)', foam: null, surfaces: 'hm', source: 'lvo' }, [
    ['LVO-060BF', 0.6, 'Black', _, _, _, _, _, _, ['LVO-060']],
    ['LVO-110BF', 1.1, 'Black', 38, 990, 790, 121, 93, 540, ['LVO-110'], 'lvo110'],
    ['LVO-160BF', 1.6, 'Black', _, _, _, _, _, _, ['LVO-160']],
  ]),
  ...family({ brand: '3m', family: 'Glazing, panel and window tapes', foam: null, surfaces: 'h', source: 'korea', note: 'Façade and window tape. Structural glazing needs project approval by the supplier.' }, [
    ['G45F', 1.1, 'Grey', 35, 585, 480, 149, 93, 720, [], 'g45'],
    ['G11F', 1.1, 'Grey', _, _, _, 149, 93, _],
    ['B11F', 1.1, 'Black', _, _, _, 149, 93, _],
    ['G16F', 1.6, 'Grey', _, _, _, 149, 93, _],
    ['B16F', 1.6, 'Black', _, _, _, 149, 93, _],
    ['G23F', 2.3, 'Grey', 35, 480, 450, 149, 93, 720, [], 'glazing'],
    ['B23F', 2.3, 'Black', 35, 480, 450, 149, 93, 720, [], 'glazing'],
    ['G90F', 2.3, 'Grey', _, _, _, 149, 93, _],
    ['B90F', 2.3, 'Black', _, _, _, 149, 93, _],
  ]),
  // Asia
  ...family({ brand: '3m', family: 'GPL family', foam: null, surfaces: 'hm', region: 'Asia', source: 'korea' }, [
    ['GPL-040GF', 0.4, 'Grey', _, _, _, 110, 85, _, ['GPL-040']],
    ['GPL-060GF', 0.6, 'Grey', _, _, _, 110, 85, _, ['GPL-060']],
    ['GPL-080GF', 0.8, 'Grey', _, _, _, 110, 85, _, ['GPL-080']],
    ['GPL-110GF', 1.1, 'Grey', _, _, _, 110, 85, _, ['GPL-110']],
    ['GPL-160GF', 1.6, 'Grey', 32, 400, _, 110, 85, 690, ['GPL-160'], 'gpl160'],
    ['GPL-200GF', 2.0, 'Grey', _, _, _, 110, 85, _, ['GPL-200']],
  ]),
  ...family({ brand: '3m', family: '5600N family', foam: null, surfaces: 'hm', region: 'Asia', source: 'korea', note: '3M Korea gives 110 / 85 °C for this family, the 3M China sheet for 5608N gives 149 / 93 °C.' }, [
    ['5604N', 0.4, 'Grey or white', _, _, _, 110, 85, _, ['5604N-GF', '5604N-GP', '5604N-WF', '5604N-WP']],
    ['5608N', 0.8, 'Grey or white', 23, 550, _, 149, 93, 800, ['5608N-GF', '5608N-GP', '5608N-WP'], 'c5608'],
    ['5611N', 1.1, 'Grey or white', _, _, _, 110, 85, _, ['5611N-GF', '5611N-GP', '5611N-WF']],
  ]),
  ...family({ brand: '3m', family: 'Korea types', foam: null, surfaces: 'h', region: 'Korea', source: 'koreaDealer' }, [
    ['4034W', 0.64, 'Not stated', _, _, _, 120, 90, _],
    ['4711', 1.1, 'White', _, _, _, 149, 93, _],
    ['Y-4800', 1.2, 'White', _, _, _, 150, 90, _, ['Y-4800-12'], 'korea'],
  ]),
  ...family({ brand: '3m', family: '86400 series', foam: null, surfaces: 'hml', region: 'Korea', source: 'koreaDealer', note: 'Thin tape for low surface energy plastics in electronics.' }, [
    ['86415', 0.15, 'Black', _, _, _, _, _, _],
    ['86420', 0.2, 'Black', _, _, _, _, _, _],
    ['86425', 0.25, 'Black', _, _, _, _, _, _],
    ['86430', 0.3, 'Black', _, _, _, _, _, _],
  ]),
  ...family({ brand: '3m', family: 'Y-4825K series', foam: null, surfaces: 'hm', region: 'Korea and Japan', source: 'y4825', note: 'Temperature limits, where given, come from the Korean dealer list.' }, [
    ['Y-4825P-02', 0.2, 'White', 17, 890, 1600, _, _, 780],
    ['Y-4825K-04', 0.4, 'White', 24, 760, 1560, 120, 90, 780, ['Y-4825F-04']],
    ['Y-4825K-06', 0.6, 'White', 30, 730, 1530, 120, 90, 780, ['Y-4825F-06']],
    ['Y-4825K-08', 0.8, 'White', 38, 720, 1510, 120, 90, 780, ['Y-4825F-08']],
    ['Y-4825K-12', 1.2, 'White', 52, 620, 1290, 120, 90, 780, ['Y-4825F-12']],
    ['Y-4825K-20', 2.0, 'White', 53, 530, 870, 120, 90, 780, ['Y-4825F-20']],
  ]),
  ...family({ brand: '3m', family: 'Y-4180 series', foam: null, surfaces: 'hm', region: 'Japan', source: 'y4180' }, [
    ['Y-4180-04', 0.4, 'Grey', 20, 730, 1610, _, _, 650],
    ['Y-4180-08', 0.8, 'Grey', 27, 490, 1010, _, _, 650],
    ['Y-4180-12', 1.2, 'Grey', 32, 450, 870, _, _, 650],
    ['Y-4180-20', 2.0, 'Grey', 33, 410, 810, _, _, 650],
  ]),
  ...family({ brand: '3m', family: 'Y-4300K series', foam: null, surfaces: 'hm', region: 'Japan', source: 'japan' }, [
    ['Y-4300K-04', 0.4, 'Grey', _, _, _, _, _, _],
    ['Y-4300K-06', 0.6, 'Grey', _, _, _, _, _, _],
    ['Y-4300K-08', 0.8, 'Grey', _, _, _, _, _, _],
    ['Y-4300K-12', 1.2, 'Grey', _, _, _, _, _, _],
    ['Y-4300K-20', 2.0, 'Grey', _, _, _, _, _, _],
  ]),
  ...family({ brand: '3m', family: 'Y-4545 series', foam: null, surfaces: 'hm', flameRetardant: true, region: 'Japan', source: 'y4545', note: 'UL94 V-0, halogen-free, according to the 2010 sheet.' }, [
    ['Y-4545-05', 0.5, 'Grey', 21, 780, 1410, _, _, _],
    ['Y-4545-07', 0.7, 'Grey', 21, 690, 1210, _, _, _],
    ['Y-4545-10', 1.0, 'Grey', 41, 490, 850, _, _, _],
    ['Y-4545-13', 1.3, 'Grey', 37, 400, 740, _, _, _],
  ]),
  ...family({ brand: '3m', family: 'Japan versions of the 4950 family', foam: null, surfaces: 'h', region: 'Japan', source: 'japan' }, [
    ['Y-4914', 0.25, 'White', _, _, _, _, _, _],
    ['Y-4920', 0.4, 'White', _, _, _, _, _, _],
    ['Y-4930', 0.64, 'White', _, _, _, _, _, _],
    ['Y-4950', 1.14, 'White', _, _, _, _, _, _],
  ]),
  ...family({ brand: '3m', family: 'Japan clear types', foam: 'solid', surfaces: 'h', clear: true, region: 'Japan', source: 'japan' }, [
    ['Y-4905J', 0.5, 'Clear', _, _, _, _, _, _],
    ['Y-4910J', 1.0, 'Clear', _, _, _, _, _, _],
  ]),
  ...family({ brand: '3m', family: 'VHX-1116G series', foam: null, surfaces: 'h', region: 'Japan', source: 'japanBook' }, [
    ['VHX-1116G-015', 0.15, 'Grey', _, _, _, _, _, _],
    ['VHX-1116G-02', 0.2, 'Grey', _, _, _, _, _, _],
    ['VHX-1116G-025', 0.25, 'Grey', _, _, _, _, _, _],
    ['VHX-1116G-03', 0.3, 'Grey', _, _, _, _, _, _],
    ['VHX-1116G-04', 0.4, 'Grey', _, _, _, _, _, _],
  ]),
]

const tesa = [
  ...family({ brand: 'tesa', family: 'ACXplus 705x (transparent)', foam: 'solid', surfaces: 'hm', clear: true, source: 'tesaTi' }, [
    ['7054', 0.5, 'Clear', 18, 900, 400, 200, 100, 1030],
    ['7055', 1.0, 'Clear', 24, 1000, 350, 200, 110, 1030],
    ['7056', 1.5, 'Clear', 26, 1000, 350, 200, 110, 1030],
    ['7058', 2.0, 'Clear', 27, 600, 300, 200, 110, 1030],
    ['75530', 3.0, 'Clear', 30, 300, 300, 200, 110, 1030],
  ]),
  ...family({ brand: 'tesa', family: 'ACXplus 725x MP (transparent)', foam: 'solid', surfaces: 'hm', clear: true, source: 'tesaRange' }, [
    ['7254', 0.5, 'Clear', 19, _, _, 200, 100, _],
    ['7255', 1.0, 'Clear', 24, _, _, 200, 100, _],
  ]),
  ...family({ brand: 'tesa', family: 'ACXplus 704x', foam: null, surfaces: 'hm', source: 'tesaTi' }, [
    ['7042', 0.5, 'Grey or white', 24, 900, 1900, 200, 110, 790],
    ['7043', 0.64, 'Grey or white', 29, 950, 1700, 200, 110, 790],
    ['7044', 1.0, 'Grey or white', 36, 1000, 1250, 200, 110, 790],
    ['7045', 1.2, 'Grey or white', 38, 1050, 1200, 200, 110, 790],
    ['7046', 1.5, 'Grey or white', 36, _, _, 200, 110, _, [], 'tesaRange'],
    ['7048', 2.0, 'Grey or white', 44, 1150, 1050, 170, 110, 790],
  ]),
  ...family({ brand: 'tesa', family: 'ACXplus 727x MP', foam: null, surfaces: 'hm', source: 'tesaRange' }, [
    ['7272', 0.64, 'Grey', 28, _, _, 200, 100, _],
    ['7273', 0.8, 'Grey', 28, _, _, 200, 100, _],
    ['7274', 1.1, 'Grey', 32, _, _, 200, 100, _],
  ]),
  ...family({ brand: 'tesa', family: 'ACXplus 706x (high adhesion)', foam: null, surfaces: 'hm', plasticizer: true, source: 'tesaTi' }, [
    ['7062', 0.5, 'Black', 32, 1100, 1500, 170, 70, 825],
    ['7063', 0.8, 'Black', 40, 1100, 1300, 170, 70, 825],
    ['7065', 1.2, 'Black', 48, 1100, 1000, 170, 70, 825],
    ['7066', 1.5, 'Black', 54, 1100, 850, 170, 70, 825],
  ]),
  ...family({ brand: 'tesa', family: 'ACXplus 728x MP', foam: null, surfaces: 'hm', source: 'tesaRange' }, [
    ['7282', 0.64, 'Black', 26, _, _, 200, 100, _],
    ['7283', 0.8, 'Black', 27, _, _, 200, 100, _],
    ['7284', 1.1, 'Black', 29, _, _, 200, 100, _],
  ]),
  ...family({ brand: 'tesa', family: 'ACXplus 707x (high resistance)', foam: null, surfaces: 'hm', source: 'tesaTi', note: 'tesa recommends an adhesion promoter for best outdoor performance.' }, [
    ['7072', 0.5, 'Black', 27, 600, 850, 220, 120, 710],
    ['7074', 1.0, 'Black', 33, 550, 500, 220, 120, 710],
    ['7076', 1.5, 'Black', 34, 500, 450, 220, 120, 710],
    ['7078', 2.0, 'Black', 37, 450, 400, 220, 120, 710],
    ['70725', 2.4, 'Black', 37, 400, 350, 220, 120, 710],
    ['70730', 2.9, 'Black', 38, 400, 350, 220, 120, 710],
    ['70740', 3.9, 'Black', 38, 350, 300, 220, 120, 710],
  ]),
  ...family({ brand: 'tesa', family: 'flameXtinct 4506x', foam: null, surfaces: 'hm', flameRetardant: true, source: 'tesaTi', note: 'Halogen-free, UL94 and FMVSS 302 compliant according to tesa.' }, [
    ['45063', 0.8, 'White', 32, 750, 600, _, _, _],
    ['45065', 1.2, 'White', 37, 750, 550, _, _, _],
  ]),
  ...family({ brand: 'tesa', family: '610xx thin acrylics', foam: null, surfaces: 'h', source: 'tesaRange' }, [
    ['61053', 0.2, 'Black', 17, _, _, 180, 90, _],
    ['61055', 0.3, 'Black', 20, _, _, 180, 90, _],
    ['61058', 0.4, 'Black', 21, _, _, 180, 90, _],
  ]),
  ...family({ brand: 'tesa', family: 'ACXplus 772xx (automotive)', foam: null, surfaces: 'h', automotive: true, source: 'tesaRangeAuto' }, [
    ['77204', 0.4, 'Grey', 22, _, _, _, 80, _],
    ['77206', 0.64, 'Grey', 24, _, _, _, 80, _],
    ['77208', 0.8, 'Grey', 24, _, _, _, 80, _],
    ['77210', 1.0, 'Grey', _, _, _, 120, 80, _, [], 'tesaAuto'],
    ['77212', 1.2, 'Grey', 27, _, _, _, 80, _],
    ['77216', 1.6, 'Grey', _, _, _, 120, 80, _, [], 'tesaAuto'],
    ['77220', 2.0, 'Grey', _, _, _, 120, 80, _, [], 'tesaAuto'],
  ]),
  ...family({ brand: 'tesa', family: 'ACXplus 78xx (automotive)', foam: null, surfaces: 'hm', automotive: true, source: 'tesaRangeAuto' }, [
    ['7805', 0.5, 'Black', 21, _, _, _, 80, _],
    ['7808', 0.8, 'Black', 26, _, _, _, 80, _],
    ['7811', 1.1, 'Black', 32, _, _, _, 80, _],
    ['7812', 1.2, 'Black', 32, _, _, _, 80, _],
    ['7815', 1.5, 'Black', 35, _, _, _, 80, _],
    ['7820', 2.0, 'Black', 35, _, _, _, 80, _],
  ]),
  ...family({ brand: 'tesa', family: 'ACXplus 778xx (automotive, primerless)', foam: null, surfaces: 'hml', automotive: true, source: 'tesaRangeAuto' }, [
    ['77805', 0.5, 'Grey', 28, _, _, _, 80, _],
    ['77808', 0.8, 'Grey', 31, _, _, _, 80, _],
    ['77811', 1.1, 'Grey', 35, _, _, _, 80, _],
    ['77815', 1.5, 'Grey', 39, _, _, _, 80, _],
  ]),
  ...family({ brand: 'tesa', family: 'ACXplus 777xx (automotive, one LSE side)', foam: null, surfaces: 'hml', automotive: true, source: 'tesaRangeAuto', note: 'Two different sides. The peel shown is the lower one; the open LSE side is higher.' }, [
    ['77708', 0.8, 'Grey', 26, _, _, _, 80, _],
    ['77711', 1.1, 'Grey', 26, _, _, _, 80, _],
    ['77715', 1.5, 'Grey', 26, _, _, _, 80, _],
  ]),
  ...family({ brand: 'tesa', family: '776xx (automotive)', foam: null, surfaces: 'h', automotive: true, source: 'tesaRangeAuto', note: 'Two different sides. The peel shown is the lower one.' }, [
    ['77608', 0.8, 'Grey', 25, _, _, _, 80, _],
    ['77611', 1.1, 'Grey', 26, _, _, _, 80, _],
    ['77615', 1.5, 'Grey', 26, _, _, _, 80, _],
  ]),
  ...family({ brand: 'tesa', family: 'ACXplus 771xx (automotive)', foam: null, surfaces: 'h', automotive: true, source: 'tesaRangeAuto' }, [
    ['77108', 0.8, 'Black', 29, _, _, _, 90, _],
    ['77112', 1.2, 'Black', 30, _, _, _, 90, _],
    ['77115', 1.5, 'Black', 34, _, _, _, 90, _],
  ]),
  ...family({ brand: 'tesa', family: '921xx High Initial Performance', foam: null, surfaces: 'hml', source: 'tesaRangeAuto' }, [
    ['92105', 0.5, 'Black', 29, _, _, _, 60, _],
    ['92108', 0.8, 'Black', 35, _, _, _, 60, _],
    ['92111', 1.1, 'Black', 39, _, _, _, 60, _],
  ]),
  ...family({ brand: 'tesa', family: '754xx / 756xx (electronics)', foam: null, surfaces: 'hm', source: 'tesaElectronics' }, [
    ['75405', 0.05, 'Black', _, _, _, _, _, _],
    ['75410', 0.1, 'Black', _, _, _, _, _, _],
    ['75415', 0.15, 'Black', _, _, _, _, _, _],
    ['75615', 0.15, 'Black', _, _, _, _, _, _],
    ['75620', 0.2, 'Black', 17, _, _, _, _, _],
    ['75625', 0.25, 'Black', _, _, _, _, _, _],
    ['75630', 0.3, 'Black', _, _, _, _, _, _],
    ['75635', 0.35, 'Black', _, _, _, _, _, _],
    ['75640', 0.4, 'Black', _, _, _, _, _, _],
    ['75645', 0.45, 'Black', _, _, _, _, _, _],
    ['75650', 0.5, 'Black', _, _, _, _, _, _],
  ]),
  ...family({ brand: 'tesa', family: '6108x (electronics)', foam: null, surfaces: 'hm', source: 'tesaElectronics' }, [
    ['61086', 0.3, 'Black', 17.5, _, _, _, _, _],
    ['61087', 0.35, 'Black', _, _, _, _, _, _],
    ['61088', 0.4, 'Black', _, _, _, _, _, _],
  ]),
  ...family({ brand: 'tesa', family: '7588x (electronics, chemical resistant)', foam: null, surfaces: 'hm', source: 'tesaElectronics' }, [
    ['75881', 0.05, 'Black', _, _, _, _, _, _],
    ['75882', 0.1, 'Black', _, _, _, _, _, _],
    ['75883', 0.15, 'Black', _, _, _, _, _, _],
    ['75884', 0.2, 'Black', 10, _, _, _, _, _],
  ]),
  ...family({ brand: 'tesa', family: '757xx (electronics, film reinforced)', foam: null, surfaces: 'hm', pet: true, source: 'tesaElectronics' }, [
    ['75710', 0.1, 'Black or white', _, _, _, _, _, _],
    ['75715', 0.15, 'Black or white', _, _, _, _, _, _],
    ['75720', 0.2, 'Black or white', 15, _, _, _, _, _],
    ['75725', 0.25, 'Black or white', _, _, _, _, _, _],
    ['75730', 0.3, 'Black or white', _, _, _, _, _, _],
  ]),
]

const nittoNote = 'Nitto tests up to 100 °C but gives no temperature limit. Not recommended for PP, PE and soft PVC without a primer.'
const nitto = [
  ...family({ brand: 'nitto', family: 'HYPERJOINT H7000 (regular)', foam: 'firm', surfaces: 'hm', source: 'h7', note: nittoNote }, [
    ['H7004', 0.4, 'Not stated', 24, _, 1910, _, _, _],
    ['H7008', 0.8, 'Not stated', 26.4, _, 1340, _, _, _],
    ['H7012', 1.2, 'Not stated', 32.8, _, 1130, _, _, _],
  ]),
  ...family({ brand: 'nitto', family: 'HYPERJOINT H8000 (soft)', foam: 'medium', surfaces: 'hm', source: 'h8', note: nittoNote }, [
    ['H8004', 0.4, 'Not stated', 17.2, _, 1650, _, _, _, ['H8004F']],
    ['H8008', 0.8, 'Not stated', 22, _, 1150, _, _, _, ['H8008F']],
    ['H8012', 1.2, 'Not stated', 24.8, _, 970, _, _, _, ['H8012F']],
    ['H8020F', 2.0, 'Not stated', _, _, _, _, _, _, ['H8020'], 'hJapan'],
  ]),
  ...family({ brand: 'nitto', family: 'HYPERJOINT H9000 (high soft)', foam: 'soft', surfaces: 'hm', source: 'h9', note: nittoNote }, [
    ['H9004', 0.4, 'Not stated', 13.2, _, 1100, _, _, _, ['H9004F']],
    ['H9008', 0.8, 'Not stated', 22, _, 740, _, _, _, ['H9008F']],
    ['H9012', 1.2, 'Not stated', 24, _, 550, _, _, _, ['H9012F']],
    ['H9016F', 1.6, 'Not stated', _, _, _, _, _, _, ['H9016'], 'hJapan'],
  ]),
]

const saintGobain = [
  ...family({ brand: 'saintgobain', family: 'Norbond A7200 (clear)', foam: 'solid', surfaces: 'hm', clear: true, source: 'a7200' }, [
    ['A7200 0.5 mm', 0.5, 'Transparent', 18, 770, 460, _, 93, _, ['A7200 0.5'], 'a7200'],
    ['A7200 0.7 mm', 0.7, 'Transparent', 18, 690, 210, _, 93, _, ['A7200 0.7'], 'a7200'],
    ['A7200 1.0 mm', 1, 'Transparent', 18, 650, 220, _, 93, _, ['A7200 1.0'], 'a7200'],
    ['A7200 1.5 mm', 1.5, 'Transparent', 30, 760, 500, _, 93, _, ['A7200 1.5'], 'a7200'],
    ['A7200 2.0 mm', 2, 'Transparent', 30, 680, 380, _, 93, _, ['A7200 2.0'], 'a7200'],
    ['A7200 3.0 mm', 3, 'Transparent', 27, 290, 430, _, 93, _, ['A7200 3.0'], 'a7200'],
  ]),
  ...family({ brand: 'saintgobain', family: 'Norbond A7300', foam: _, surfaces: 'hm', source: 'a7300' }, [
    ['A7300 0.5 mm', 0.5, 'Grey', 19, 590, 460, _, 93, _, ['A7300 0.5'], 'a7300'],
    ['A7300 0.8 mm', 0.8, 'Grey', 24, 760, 430, _, 93, _, ['A7300 0.8'], 'a7300'],
    ['A7300 1.1 mm', 1.1, 'Grey', 34, 690, 330, _, 93, _, ['A7300 1.1'], 'a7300'],
    ['A7300 1.6 mm', 1.6, 'Grey', 46, 690, 450, _, 93, _, ['A7300 1.6'], 'a7300eu'],
  ]),
  ...family({ brand: 'saintgobain', family: 'Norbond A7300M', foam: _, surfaces: 'hm', source: 'a7300m' }, [
    ['A7300M 0.5 mm', 0.5, 'Grey', 25, 490, 430, _, 93, _, ['A7300M 0.5'], 'a7300m'],
    ['A7300M 0.8 mm', 0.8, 'Grey', 38, 590, 700, _, 93, _, ['A7300M 0.8'], 'a7300m'],
    ['A7300M 1.1 mm', 1.1, 'Grey', 46, 620, 410, _, 93, _, ['A7300M 1.1'], 'a7300m'],
    ['A7300M 1.5 mm', 1.5, 'Grey', 32, 470, 380, _, 93, _, ['A7300M 1.5'], 'a7300m'],
  ]),
  ...family({ brand: 'saintgobain', family: 'Norbond A7350', foam: 'firm', surfaces: 'hm', source: 'a7350' }, [
    ['A7350 1.1 mm', 1.1, 'Grey', 53, 980, 580, _, 93, _, ['A7350 1.1'], 'a7350'],
  ]),
  ...family({ brand: 'saintgobain', family: 'Norbond A7400', foam: _, surfaces: 'hm', source: 'a7400' }, [
    ['A7400 0.6 mm', 0.6, 'White', 25, 820, 500, _, 93, _, ['A7400 0.6'], 'a7400'],
    ['A7400 1.1 mm', 1.1, 'White', 35, 720, 510, _, 93, _, ['A7400 1.1'], 'a7400'],
    ['A7400 2.0 mm', 2, 'White', 43, 730, 430, _, 93, _, ['A7400 2.0'], 'a7400'],
  ]),
  ...family({ brand: 'saintgobain', family: 'Norbond A7450', foam: 'firm', surfaces: 'h', source: 'a7450' }, [
    ['A7450 1.1 mm', 1.1, 'White', 53, 980, 580, _, 93, _, ['A7450 1.1'], 'a7450'],
  ]),
  ...family({ brand: 'saintgobain', family: 'Norbond A7500', foam: _, surfaces: 'hm', source: 'a7500' }, [
    ['A7500 0.7 mm', 0.7, 'Black', 21, 650, 440, _, 93, _, ['A7500 0.7'], 'a7500'],
    ['A7500 1.1 mm', 1.1, 'Black', 24, 660, 340, _, 93, _, ['A7500 1.1'], 'a7500'],
    ['A7500 1.6 mm', 1.6, 'Black', 26, 520, 340, _, 93, _, ['A7500 1.6'], 'a7500'],
  ]),
  ...family({ brand: 'saintgobain', family: 'Norbond A7600', foam: _, surfaces: 'h', source: 'a7600' }, [
    ['A7600 0.8 mm', 0.8, 'Grey', _, _, _, _, 93, _, ['A7600 0.8'], 'a7600'],
    ['A7600 1.1 mm', 1.1, 'Grey', 39, 570, 540, _, 93, _, ['A7600 1.1'], 'a7600'],
    ['A7600 1.6 mm', 1.6, 'Grey', _, _, _, _, 93, _, ['A7600 1.6'], 'a7600'],
  ]),
]

const avery = [
  ...family({ brand: 'avery', family: 'AFB 66 general purpose', foam: 'firm', surfaces: 'h', source: 'afbGuide' }, [
    ['AFB 6625W', 0.25, 'White', _, _, _, 160, 120, 800, []],
    ['AFB 6610W', 1, 'White', 22.7, 600, 580, 160, 120, 800, [], 'afb6610W'],
    ['AFB 6625G', 0.25, 'Grey', _, _, _, 160, 120, 750, []],
    ['AFB 6640G', 0.4, 'Grey', 10.8, _, 770, 150, _, 750, [], 'afb6640G'],
    ['AFB 6660G', 0.6, 'Grey', 14.4, 700, 710, _, 120, 750, [], 'afb6660G'],
    ['AFB 6680G', 0.8, 'Grey', 17, 620, 630, _, 120, 750, [], 'afb6680G'],
    ['AFB 6610G', 1, 'Grey', 22, 600, 600, 160, 120, 750, [], 'afb6610G'],
    ['AFB 6612G', 1.2, 'Grey', 25.9, 570, 580, 150, _, 750, [], 'afb6612G'],
    ['AFB 6615G', 1.5, 'Grey', _, _, _, 160, 120, 750, []],
    ['AFB 6620G', 2, 'Grey', _, _, _, 160, 120, 750, []],
  ]),
  ...family({ brand: 'avery', family: 'AFB 66 general purpose, clear', foam: 'solid', surfaces: 'h', clear: true, source: 'afbGuide' }, [
    ['AFB 6625C', 0.25, 'Transparent', _, _, _, 160, 120, 1000, []],
    ['AFB 6650C', 0.5, 'Transparent', 11.4, 700, 680, _, 100, 1000, [], 'afb6650C'],
    ['AFB 6664C', 0.64, 'Transparent', _, _, _, 160, 120, 1000, []],
    ['AFB 6680C', 0.8, 'Transparent', _, _, _, 160, 120, 1000, []],
    ['AFB 6610C', 1, 'Transparent', _, _, _, 160, 120, 1000, []],
  ]),
  ...family({ brand: 'avery', family: 'AFB 61 multipurpose', foam: 'soft', surfaces: 'hm', plasticizer: true, source: 'afbBrochure' }, [
    ['AFB 6140G', 0.4, 'Grey', 21.5, 810, 820, 150, 90, 700, [], 'afb6140G'],
    ['AFB 6164G', 0.64, 'Grey', 24.8, _, 770, 150, _, 700, ['AFB 6164GW'], 'afb6164G'],
    ['AFB 6180G', 0.8, 'Grey', 28.7, 730, 750, 150, 90, 700, [], 'afb6180G'],
    ['AFB 6111G', 1.1, 'Grey', 31.4, 670, 680, 150, _, 700, ['AFB 6111GW'], 'afb6111G'],
    ['AFB 6115G', 1.5, 'Grey', _, _, _, _, _, 700, []],
    ['AFB 6120G', 2, 'Grey', _, _, _, _, _, 700, []],
  ]),
  ...family({ brand: 'avery', family: 'AFB 61 multipurpose, black', foam: _, surfaces: 'hm', plasticizer: true, source: 'afbBrochure' }, [
    ['AFB 6105B', 0.15, 'Black', _, _, _, _, _, _, []],
    ['AFB 6102B', 0.2, 'Black', _, _, _, _, _, _, []],
    ['AFB 6140B', 0.4, 'Black', _, _, _, _, _, _, []],
    ['AFB 6164B', 0.64, 'Black', 24.1, _, 770, 150, _, _, [], 'afb6164B'],
    ['AFB 6180B', 0.8, 'Black', _, _, _, _, _, _, []],
    ['AFB 6111B', 1.1, 'Black', 29.9, 670, 680, 150, 90, _, [], 'afb6111B'],
    ['AFB 6115B', 1.5, 'Black', 33.4, _, 615, 150, 90, _, [], 'afb6115B'],
  ]),
  ...family({ brand: 'avery', family: 'AFB 61 multipurpose, white', foam: 'firm', surfaces: 'hm', plasticizer: true, source: 'afbGuide' }, [
    ['AFB 6140W', 0.4, 'White', 21.7, 870, 880, 150, 90, 920, [], 'afb6140W'],
    ['AFB 6164W', 0.64, 'White', 26.6, 810, 830, 150, 90, 920, [], 'afb6164W'],
    ['AFB 6180W', 0.8, 'White', 29.6, _, 780, 150, _, 920, [], 'afb6180W'],
    ['AFB 6111W', 1.1, 'White', 33.2, 760, 770, 150, 90, 920, ['AFB 6111WA'], 'afb6111WA'],
    ['AFB 6112W', 1.2, 'White', _, _, _, _, _, 920, []],
    ['AFB 6130W', 3, 'White', _, _, _, _, _, 920, []],
  ]),
  ...family({ brand: 'avery', family: 'AFB 62 low surface energy', foam: 'soft', surfaces: 'hml', source: 'afbGuide' }, [
    ['AFB 6264B', 0.64, 'Black', 23.4, 780, 790, 150, 110, 800, [], 'afb6264B'],
    ['AFB 6280B', 0.8, 'Black', 27.3, 740, 760, 150, 110, 800, [], 'afb6280B'],
    ['AFB 6211B', 1.1, 'Black', 30.6, 700, 710, 150, 110, 800, [], 'afb6211B'],
    ['AFB 6215B', 1.5, 'Black', 33.8, 620, 630, 150, 110, 800, [], 'afb6215B'],
  ]),
  ...family({ brand: 'avery', family: 'AFB 63', foam: _, surfaces: 'hm', source: 'afb6311G' }, [
    ['AFB 6311G', 1.1, 'Grey', 22, 450, 500, 150, 100, _, []],
  ]),
  ...family({ brand: 'avery', family: 'AFB 64 low surface energy', foam: _, surfaces: 'hml', source: 'afb6411W' }, [
    ['AFB 6464W', 0.64, 'White', 24, 805, 820, 120, 100, 800, ['AFB 6464WR'], 'afb6464WR'],
    ['AFB 6411W', 1.1, 'White', 28.2, 740, 725, 120, 100, 800, []],
  ]),
  ...family({ brand: 'avery', family: 'AFB 220 low surface energy', foam: 'soft', surfaces: 'hml', source: 'afbBrochure' }, [
    ['AFB 22040B', 0.4, 'Black', _, _, _, _, _, _, []],
    ['AFB 22064B', 0.64, 'Black', _, _, _, _, _, _, []],
    ['AFB 22080B', 0.8, 'Black', _, _, _, _, _, _, []],
    ['AFB 22110B', 1.1, 'Black', _, _, _, _, _, _, []],
    ['AFB 22150B', 1.5, 'Black', _, _, _, _, _, _, []],
  ]),
]

const scapa = [
  ...family({ brand: 'scapa', family: 'AS12x0 (high temperature, before powder coating)', foam: 'firm', surfaces: 'h', source: 'as1230' }, [
    ['AS1230', 0.64, 'Grey', 21, _, 770, 210, 150, 640, []],
    ['AS1250', 0.8, 'Grey or white', _, _, _, _, _, _, [], 'scapaGuide'],
    ['AS1270', 1.14, 'Grey', _, _, 670, 210, 150, 640, [], 'as1270'],
    ['AS12T0', 2, 'Grey or white', 28, _, 480, 210, 150, 800, [], 'as12t0'],
    ['AS12Y0', 3, 'White', 28, _, 400, 210, 150, 800, [], 'as12y0'],
  ]),
  ...family({ brand: 'scapa', family: 'AS11x0 clear', foam: 'solid', surfaces: 'hm', clear: true, source: 'as1160' }, [
    ['AS1100', 0.25, 'Transparent', 14, _, 720, 180, 120, 950, [], 'as1100'],
    ['AS1130TP', 0.64, 'Transparent', 22, _, 560, 180, 120, 950, ['AS1130'], 'as1130tp'],
    ['AS1160', 1, 'Transparent', 28, _, 480, 180, 120, 950, ['AS1160TP']],
    ['AS11B0', 1.5, 'Transparent', 30, _, 400, 180, 120, 950, ['AS11B0TP'], 'as11b0'],
    ['AS11T0', 2, 'Transparent', 34, _, 320, 180, 120, 950, ['AS11T0TP'], 'as11t0'],
    ['AS1130TL', 0.64, 'Translucent', _, _, _, _, 120, _, [], 'scapaGuide'],
    ['AS1170', 1.14, 'Translucent', 28, _, 480, 180, 120, 950, ['AS1170TL'], 'as1170'],
  ]),
  ...family({ brand: 'scapa', family: 'AS16x0', foam: 'medium', surfaces: 'hm', source: 'as1670' }, [
    ['AS1670', 1.14, 'Grey', 32, _, 560, 180, 150, 720, []],
  ]),
  ...family({ brand: 'scapa', family: 'AS14x0-B', foam: 'soft', surfaces: 'hm', source: 'as1410' }, [
    ['AS1410-B', 0.4, 'Black', 30, _, _, 230, 150, 780, []],
    ['AS1450-B', 0.8, 'Black', _, _, _, 230, 150, _, [], 'scapaGuide'],
  ]),
  ...family({ brand: 'scapa', family: 'AS12xK and AS19xK (plastics)', foam: _, surfaces: 'hm', note: 'Made for plastics that are hard to bond. The maker recommends a primer on PE and PP.', source: 'as123k' }, [
    ['AS123K', 0.64, 'White', 16, _, 640, 120, 80, 820, []],
    ['AS127K', 1.14, 'White', 24, _, 560, 120, 80, 800, [], 'as127k'],
    ['AS193K', 0.64, 'Black', _, _, _, 110, 90, _, [], 'scapaGuide'],
    ['AS197K', 1.14, 'Black', _, _, _, 110, 90, _, [], 'scapaGuide'],
  ]),
]

// H-O Products publishes one short specification per AFTC number. Thickness was converted from inch.
// Left out: heat activated HA types, 2510/2520 (with ionomer film) and SGW (thickness on the page contradicts SGB and SGG).
const aftcNote = 'The values come from a converter that sells AFTC tapes, not from AFTC itself.'
const aftc = [
  ...family({ brand: 'aftc', family: 'AM93 automotive', foam: _, surfaces: 'hm', plasticizer: true, automotive: true, source: 'aftcCore', note: aftcNote }, [
    ['AM9304', 0.4, 'Not stated', 28, 720, 680, 190, 120, _],
    ['AM9306', 0.6, 'Not stated', 29.8, 680, 660, 190, 120, _],
    ['AM9308', 0.8, 'Not stated', 29.8, 630, 630, 190, 120, _],
    ['AM9316', 1.6, 'Not stated', 31.5, 540, 570, 190, 120, _],
    ['AM9320', 2, 'Not stated', 31.5, 500, 530, 190, 120, _],
    ['AM9330', 3, 'Not stated', 31.5, 440, 480, 190, 120, _],
  ]),
  ...family({ brand: 'aftc', family: 'AM93 automotive', foam: _, surfaces: 'hm', automotive: true, source: 'aftcCore', note: aftcNote }, [
    ['AM9312', 1.2, 'Grey', 31.5, 590, 590, 190, 120, 830],
  ]),
  ...family({ brand: 'aftc', family: '5xxx direct foam', foam: _, surfaces: 'hm', source: 'aftcCore', note: aftcNote }, [
    ['5004', 0.4, 'Not stated', 29.8, 770, 580, 190, 120, _],
    ['5005', 0.4, 'Not stated', 33.3, 740, 520, 190, 120, _],
    ['5008', 0.8, 'Not stated', 31.5, 650, 650, 190, 120, _],
    ['5011', 1.2, 'Not stated', 38.5, 590, 590, 190, 120, _],
    ['5024', 1.6, 'Not stated', 38.5, 540, 540, 190, 120, _],
    ['5032', 0.8, 'Not stated', 31.5, 630, 550, 190, 120, _],
    ['5046', 0.6, 'Not stated', 29.8, 740, 580, 190, 120, _],
    ['5056', 1.6, 'Not stated', 38.5, 540, 540, 190, 120, _],
    ['5091', 2.3, 'Not stated', 40.3, 500, 500, 190, 120, _],
    ['5312', 2, 'White', 38.5, 490, 540, 190, 120, 880],
    ['5313', 2, 'Not stated', 38.5, 490, 540, 190, 120, _],
    ['5330', 0.6, 'Not stated', 33.3, 740, 630, 190, 120, _],
    ['5359', 3, 'Not stated', 40.3, 530, 400, 190, 120, _],
  ]),
  ...family({ brand: 'aftc', family: '5xxx direct foam', foam: _, surfaces: 'h', source: 'aftcCore', note: aftcNote }, [
    ['5013', 1.2, 'Not stated', 38.5, 590, 590, 190, 120, _],
    ['5350', 1.2, 'Not stated', 38.5, 590, 590, 190, 120, _],
  ]),
  ...family({ brand: 'aftc', family: '60xx (before powder coating)', foam: _, surfaces: 'h', source: 'aftcCore', note: aftcNote }, [
    ['6004', 0.4, 'Not stated', 22.8, 760, 620, 220, 160, _],
    ['6008', 0.8, 'Not stated', 26.3, 630, 610, 220, 160, _],
    ['6011', 1.2, 'Not stated', 28, 580, 570, 220, 160, _],
  ]),
  ...family({ brand: 'aftc', family: '51xx removable', foam: _, surfaces: 'hm', source: 'aftcCore', note: aftcNote }, [
    ['5106', 0.6, 'Not stated', 24.5, 630, 620, 160, 100, 1040],
    ['5108', 0.8, 'Not stated', 28, 570, 580, 160, 100, 1040],
    ['5115', 1.5, 'Not stated', 31.5, 520, 570, 160, 100, 1040],
  ]),
  ...family({ brand: 'aftc', family: '53xx transparent', foam: 'solid', surfaces: 'hm', clear: true, source: 'aftcCore', note: aftcNote }, [
    ['5304', 0.4, 'Transparent', 29.8, 680, 610, 160, 100, _],
    ['5305', 0.5, 'Transparent', 29.8, 680, 610, 160, 100, _],
    ['5325', 2.5, 'Transparent', 38.5, 440, 400, 160, 100, 900],
  ]),
  ...family({ brand: 'aftc', family: '53xx transparent', foam: 'solid', surfaces: 'hm', plasticizer: true, clear: true, source: 'aftcCore', note: aftcNote }, [
    ['5308', 0.8, 'Transparent', 31.5, 630, 550, 160, 100, _],
    ['5310', 1, 'Transparent', 31.5, 630, 580, 160, 100, _],
    ['5315', 1.5, 'Transparent', 35, 540, 480, 160, 100, _],
    ['5320', 2, 'Transparent', 36.8, 490, 430, 160, 100, _],
    ['5321', 3, 'Transparent', 40.3, 410, 340, 160, 100, _],
  ]),
  ...family({ brand: 'aftc', family: '53xx transparent', foam: 'solid', surfaces: 'h', clear: true, source: 'aftcCore', note: aftcNote }, [
    ['8502P', 0.25, 'Transparent', 26.3, 740, 590, 160, 100, _],
  ]),
  ...family({ brand: 'aftc', family: 'Ultra thin', foam: _, surfaces: 'hm', source: 'aftcCore', note: aftcNote }, [
    ['815', 0.15, 'Not stated', 24.5, 780, 720, 160, 100, _],
    ['816', 0.15, 'Not stated', 24.5, 780, 720, 160, 100, _],
    ['820', 0.2, 'Not stated', 26.3, 770, 710, 160, 100, _],
    ['821', 0.2, 'White', 26.3, 770, 710, _, 100, _],
    ['8302', 0.25, 'Grey', 28, 760, 700, 160, 100, _],
    ['8303', 0.25, 'White', 28, 760, 700, 160, 100, _],
  ]),
  ...family({ brand: 'aftc', family: 'AM94 automotive', foam: _, surfaces: 'hm', automotive: true, source: 'aftcCoated', note: aftcNote }, [
    ['AM9404', 0.4, 'Grey', 26.3, 740, 630, 160, 100, 830],
    ['AM9406', 0.6, 'Not stated', 29.8, 740, 660, 160, 100, _],
    ['AM9408', 0.8, 'Not stated', 33.3, 630, 620, 160, 100, _],
    ['AM9412', 1.2, 'Not stated', 35, 590, 590, 160, 100, _],
    ['AM9416', 1.6, 'Not stated', 36.8, 540, 560, 160, 100, _],
    ['AM9420', 2, 'Grey', 38.5, 500, 530, 160, 100, 830],
    ['AM9423', 2.3, 'Not stated', 40.3, 480, 490, 160, 100, _],
    ['AM9430', 3, 'White', 40.3, 460, 410, 160, 100, _],
  ]),
  ...family({ brand: 'aftc', family: 'AM96 automotive', foam: _, surfaces: 'hml', automotive: true, source: 'aftcCoated', note: aftcNote }, [
    ['AM9604', 0.4, 'Black', 24.5, 720, 900, 120, 90, 590],
    ['AM9606', 0.6, 'Black', 29.8, 720, 880, 120, 90, 590],
    ['AM9608', 0.8, 'Black', 31.5, 680, 730, 120, 90, 590],
    ['AM9611', 1.1, 'Black', 45.5, 650, 710, 120, 90, 590],
    ['AM9615', 1.5, 'Black', 45.5, 610, 700, 120, 90, 590],
    ['AM9620', 2, 'Black', 45.5, 580, 680, 120, 90, 590],
    ['AM9623', 2.3, 'Black', 45.5, 560, 670, 120, 90, 590],
  ]),
  ...family({ brand: 'aftc', family: 'AM98 automotive', foam: _, surfaces: 'hml', automotive: true, source: 'aftcCoated', note: aftcNote }, [
    ['AM9804', 0.4, 'Black', 22.8, 720, 880, 100, 90, 590],
    ['AM9806', 0.6, 'Black', 26.3, 720, 770, 120, 90, 590],
    ['AM9808', 0.8, 'Black', 28, 720, 770, 120, 90, 590],
    ['AM9811', 1.2, 'Black', 36.8, 650, 710, 120, 90, 590],
    ['AM9815', 1.5, 'Black', 35, 610, 690, 120, 90, 590],
    ['AM9820', 2, 'Black', 35, 580, 680, 120, 90, 590],
  ]),
  ...family({ brand: 'aftc', family: 'AM99 automotive', foam: _, surfaces: 'hml', automotive: true, source: 'aftcCoated', note: aftcNote }, [
    ['AM9908', 0.8, 'Not stated', 42, 750, 600, 120, 90, _],
    ['AM9911', 1.1, 'Black', 47.3, 690, 580, 120, 90, 560],
    ['AM9915', 1.5, 'Black', 47.3, 690, 560, 120, 90, 560],
  ]),
  ...family({ brand: 'aftc', family: '53xx general purpose', foam: _, surfaces: 'hm', source: 'aftcCoated', note: aftcNote }, [
    ['5319', 0.6, 'Black', 33.3, 690, 660, 160, 100, 830],
    ['5326', 0.4, 'Grey', 31.5, 670, 700, 160, 100, 830],
    ['5327', 0.4, 'Black', 31.5, 670, 700, 160, 100, 830],
    ['5333', 0.6, 'White', 33.3, 690, 660, 160, 100, 830],
    ['5335', 0.8, 'White', 33.3, 630, 650, 160, 100, 830],
    ['5336', 0.6, 'Grey', 33.3, 690, 670, 160, 100, 830],
    ['5339', 0.8, 'Grey', 38.5, 630, 640, 160, 100, 830],
    ['5341', 1.2, 'Grey', 40.3, 590, 590, 160, 100, 830],
    ['5345', 1.2, 'White', 40.3, 590, 590, 160, 100, 830],
    ['5347', 1.2, 'Black', 40.3, 590, 590, 160, 100, 830],
    ['5356', 1.6, 'Not stated', 40.3, 550, 540, 160, 100, _],
    ['5391', 2.3, 'Not stated', 40.3, 500, 500, 160, 100, _],
    ['5399', 3, 'Not stated', 42, 490, 450, 160, 100, _],
  ]),
  ...family({ brand: 'aftc', family: '53xx general purpose', foam: _, surfaces: 'hm', plasticizer: true, source: 'aftcCoated', note: aftcNote }, [
    ['5355', 1.6, 'Not stated', 40.3, 590, 590, 160, 100, _],
    ['5357', 1.6, 'Not stated', 40.3, 550, 540, 160, 100, _],
    ['5389', 2, 'Not stated', 42, 500, 520, 160, 100, _],
    ['5390', 2, 'Not stated', 42, 500, 520, 160, 100, _],
    ['5392', 2.3, 'Not stated', 40.3, 500, 500, 160, 100, _],
    ['5393', 2.3, 'Not stated', 40.3, 500, 500, 160, 100, _],
  ]),
  ...family({ brand: 'aftc', family: 'AM1011HC low surface energy', foam: _, surfaces: 'hml', source: 'aftcCoated', note: aftcNote }, [
    ['AM1011HC', 1.1, 'Not stated', 29.8, 500, 520, 100, 80, _],
  ]),
  ...family({ brand: 'aftc', family: '53xx low temperature', foam: _, surfaces: 'hm', plasticizer: true, source: 'aftcCoated', note: aftcNote }, [
    ['5343', 1.2, 'Not stated', 38.5, 590, 590, 150, 100, _],
    ['5351', 1.2, 'White', 38.5, 590, 590, 160, 100, _],
  ]),
  ...family({ brand: 'aftc', family: '53xx low temperature', foam: _, surfaces: 'hm', source: 'aftcCoated', note: aftcNote }, [
    ['5353', 1.6, 'Grey', 38.5, 540, 540, _, 100, 800],
  ]),
  ...family({ brand: 'aftc', family: '64xx low surface energy', foam: _, surfaces: 'hml', source: 'aftcCoated', note: aftcNote }, [
    ['6402', 0.2, 'Not stated', 22.8, 730, 760, 120, 90, _],
    ['6404', 0.4, 'Not stated', 26.3, 720, 760, 120, 90, _],
    ['6406', 0.6, 'Black', 31.5, 720, 720, _, 90, _],
    ['6408', 0.8, 'Not stated', 35, 720, 680, 120, 90, _],
    ['6411', 1.1, 'Not stated', 40.3, 650, 650, 120, 90, _],
    ['6415', 1.5, 'Not stated', 40.3, 610, 610, 120, 90, _],
    ['6420', 2, 'Not stated', 40.3, 580, 600, 120, 90, _],
  ]),
  ...family({ brand: 'aftc', family: '53xx plastic bonding', foam: _, surfaces: 'hm', source: 'aftcCoated', note: aftcNote }, [
    ['5332', 0.6, 'Not stated', 36.8, 740, 700, 160, 100, _],
    ['5352', 1.2, 'Not stated', 45.5, 590, 570, 160, 100, _],
  ]),
  ...family({ brand: 'aftc', family: 'SC structural cladding', foam: _, surfaces: 'hm', source: 'aftcCoated', note: aftcNote }, [
    ['SC06B', 0.6, 'Black', 33.3, 690, 670, 160, 100, _],
    ['SC06G', 0.6, 'Grey', 33.3, 690, 670, 160, 100, _],
    ['SC06W', 0.6, 'White', 33.3, 690, 680, 160, 100, _],
    ['SC11B', 1.2, 'Black', 40.3, 590, 590, 160, 100, _],
    ['SC11G', 1.2, 'Grey', 38.5, 590, 590, _, 100, 830],
    ['SC11W', 1.2, 'White', 40.3, 590, 590, 160, 100, _],
    ['SC15B', 1.6, 'Black', 40.3, 540, 540, 160, 100, _],
    ['SC15G', 1.6, 'Grey', 40.3, 540, 540, 160, 100, _],
    ['SC15W', 1.6, 'White', 40.3, 540, 540, 160, 100, _],
  ]),
  ...family({ brand: 'aftc', family: 'SG structural glazing', foam: _, surfaces: 'hm', plasticizer: true, source: 'aftcCoated', note: aftcNote }, [
    ['SGB', 2.3, 'Black', 35, 500, 520, _, 100, _],
    ['SGG', 2.3, 'Grey', 35, 500, 520, _, 100, _],
  ]),
  ...family({ brand: 'aftc', family: 'Ultra thin', foam: _, surfaces: 'hm', source: 'aftcCoated', note: aftcNote }, [
    ['8402', 0.25, 'Not stated', 29.8, 720, 720, 160, 100, _],
    ['8403', 0.25, 'Not stated', 29.8, 720, 720, 160, 100, _],
    ['8404', 0.4, 'Not stated', 31.5, 700, 680, 160, 100, _],
  ]),
]


// Special acrylic tapes, not foam. The sheet gives T-peel, which cannot be compared with 90° peel.
const sekisui = [
  ...family({ brand: 'sekisui', family: '#5100 special acrylic series', foam: _, surfaces: 'h', notFoam: true, source: 'sekisui', note: 'The maker calls this a special acrylic tape, not a foam tape. The sheet is old and gives only T-peel, so check with the maker.' }, [
    ['5102A', 0.29, 'White', _, 1200, 1400, _, _, _],
    ['5104A', 0.49, 'White', _, 1000, 1200, _, _, _],
    ['5106A', 0.69, 'White', _, 1000, 1100, _, _, _],
    ['5101A', 1.09, 'White', _, 1000, 1000, _, _, _],
  ]),
]

const lohmann = [
  ...family({ brand: 'lohmann', family: 'DuploCOLL acrylic foam', foam: _, surfaces: 'hm', source: 'lohmann', note: 'Lohmann presents it for window systems (PVC, aluminium, coated wood) and gives no strength values.' }, [
    ['DuploCOLL 53511.4', 1.1, 'Not stated', _, _, _, _, _, _, ['53511']],
  ]),
]

// Hannam gives minimum values for 180° peel after 30 minutes, which cannot be compared.
const hannam = [
  ...family({ brand: 'hannam', family: 'HN transparent', foam: 'solid', surfaces: 'h', clear: true, source: 'hn1080', region: 'Korea', note: 'The sheet gives only minimum values: 180° peel 1.0 kg/10 mm after 30 minutes, shear 6.0 kg/cm², heat resistance 120 °C.' }, [
    ['HN-1080TP', 0.8, 'Transparent', _, _, _, _, _, _, ['1080TP']],
  ]),
  ...family({ brand: 'hannam', family: 'HN grey (automotive)', foam: _, surfaces: 'h', automotive: true, source: 'hn1160', region: 'Korea', note: 'The dealer gives only minimum values: 180° peel 1.5 kg/10 mm, shear 5.5 kg/cm², heat resistance 120 °C.' }, [
    ['HN-1160GT', 1.6, 'Grey', _, _, _, _, _, _, ['1160GT']],
  ]),
]

export const TAPES = [...threeM, ...tesa, ...nitto, ...saintGobain, ...avery, ...scapa, ...aftc, ...sekisui, ...lohmann, ...hannam]
