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
]

// Values may only be compared directly when both tapes are in the same method group.
export const METHODS = {
  astm: { group: 'astm', text: 'Based on ASTM D3330 (peel) and D1002 (shear), after 72 hours' },
  // This table states no method, but its peel values equal those in tesa's ASTM based
  // technical sheet for every tape that is in both.
  tesaTable: { group: 'astm', text: 'Method not stated, but the values agree with the tesa sheet that is based on ASTM D3330' },
  nitto: { group: 'nitto', text: 'Nitto method: peel after 30 minutes, shear after 24 hours at 50 mm/min' },
  jp: { group: 'jp', text: '3M Japan method: after 72 hours, 10 kg roller, 300 mm/min' },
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
const src = (title, url, date, method = 'none') => ({ title, url, date, method, checked: CHECKED })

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
}

// Family fields: brand, family, foam (firm | medium | soft | solid | null when not stated),
// surfaces (h = metal, glass; m = ABS, PC, PMMA; l = PP, TPO), and flags:
// clear, flameRetardant, plasticizer (suits soft PVC), pet (film reinforced), automotive,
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

export const TAPES = [...threeM, ...tesa, ...nitto]
