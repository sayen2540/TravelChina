export const trip = {
  title: 'Shenzhen × Hong Kong',
  edition: 'TRAVEL PLAN / UPDATED 24 NOV 2026 • CITY WALK EDITION',
  subtitle: '3–7 ธันวาคม 2026 | 5 วัน 4 คืน • 2 คน • City walk / วัด / ช้อปปิ้ง / วิวเมือง',
  start: '2026-12-03', end: '2026-12-07', tz: 'Asia/Shanghai',
  flights: [
    { id: 'out', date: '2026-12-03', from: 'BKK', to: 'SZX', dep: '12:10', arr: '15:55', label: 'ขาไป' },
    { id: 'back', date: '2026-12-07', from: 'SZX', to: 'BKK', dep: '16:10', arr: '18:15', label: 'ขากลับ' }
  ],
  notes: [
    '4 ธ.ค. เส้นทางใหม่: Wong Tai Sin → Mong Kok → Yau Ma Tei → Central → Wan Chai → Star Ferry → Tsim Sha Tsui',
    'เวลาเป็นกรอบยืดหยุ่น เพื่อด่านและรอบรถไฟกลับ',
    'SZ = Shenzhen / HK = Hong Kong • สมมติพัก Futian',
    'ภาพประกอบเป็นภาพวาดบรรยากาศ ไม่ใช่ภาพถ่ายสถานที่จริง'
  ]
};

export const days = [
  { date: '2026-12-03', num: '03', dow: 'พฤ.', city: 'SZ', title: 'Arrival & Futian', img: 'img/d3.jpg',
    morning: [['12:10', 'BKK → 15:55 SZX', 'flight'], ['', 'เข้าโรงแรม / พักผ่อน', 'hotel']],
    evening: [['18:00', 'COCO Park / ช้อปปิ้ง', 'shop'], ['', 'Fei Da Chu มื้อเย็น', 'food', true]],
    optional: 'พักคาเฟ่ / เดินรอบ Futian' },
  { date: '2026-12-04', num: '04', dow: 'ศ.', city: 'HK', title: 'Hong Kong City Walk', img: 'img/d4.jpg',
    morning: [['07:30', 'ออกจากโรงแรม', 'go'], ['09:30', 'วัด Wong Tai Sin', 'temple'], ['10:45', 'Mong Kok / Sneaker Street', 'shop'], ['12:00', 'Yau Ma Tei / มื้อกลางวัน', 'food']],
    evening: [['13:30', 'Central & SoHo', 'walk'], ['15:30', 'Wan Chai / Blue House', 'walk'], ['16:45', 'เดินไปท่าเรือ', 'walk'], ['17:00', 'Star Ferry → Tsim Sha Tsui (17:00–17:30)', 'ferry'], ['', 'ชม Victoria Harbour / มื้อเย็น / กลับ SZ', 'view']],
    optional: 'Causeway Bay หากยังมีเวลา; ตัดก่อนถ้าเหนื่อย' },
  { date: '2026-12-05', num: '05', dow: 'ส.', city: 'SZ', title: 'วัดและย่าน Futian', img: 'img/d5.jpg',
    morning: [['09:00', 'Hongfa Temple / Fairy Lake', 'temple'], ['', 'ไหว้พระ / เดินชมธรรมชาติ', 'walk']],
    evening: [['13:00', 'Shenzhen Eye', 'view'], ['15:00', 'UpperHills / คาเฟ่ / ช้อปปิ้ง', 'shop'], ['18:30', 'Civic Center / วิวตึกยามค่ำ', 'view']],
    optional: 'Lianhuashan Park ก่อน Civic Center' },
  { date: '2026-12-06', num: '06', dow: 'อา.', city: 'SZ', title: 'Nanshan / Waterfront', img: 'img/d6.jpg',
    morning: [['09:30', 'Nantou Ancient City', 'walk'], ['', 'Portrait / Photobooth (ถ้าพบร้าน)', 'photo']],
    evening: [['13:00', 'MixC World / ช้อปปิ้ง', 'shop'], ['17:00', '3rd Chushan Hot Pot (Houhai)', 'food', true], ['19:00', 'Shenzhen Talent Park / วิวเมือง', 'view']],
    optional: 'K11 ECOAST ช่วงบ่าย หากเวลาเหลือ' },
  { date: '2026-12-07', num: '07', dow: 'จ.', city: 'SZ', title: 'Departure', img: 'img/d7.jpg',
    morning: [['', 'ซื้อของฝาก / เช็คเอาต์', 'shop'], ['11:30', 'ออกไปสนามบิน', 'go']],
    evening: [['13:10', 'ถึง SZX (เป้าหมาย)', 'flight'], ['16:10', 'SZX → 18:15 BKK', 'flight']],
    optional: 'ไม่เพิ่มสถานที่ไกลโรงแรม' }
];

export const hkWalk = {
  title: 'Hong Kong • City walk', date: '2026-12-04',
  sub: '4 ธ.ค. | จากเกาลูนสู่ฝั่งฮ่องกง แล้วกลับมาชมวิวอ่าวช่วงเย็น',
  chain: [['Wong Tai Sin', 'ไหว้พระ'], ['Mong Kok', 'เมืองเก่า'], ['Yau Ma Tei', 'ถนนเก่า / มื้อเที่ยง'], ['Central', 'SoHo / ตึกสูง'], ['Wan Chai', 'Blue House'], ['Ferry Pier', 'เดินไปท่าเรือ'], ['Star Ferry', 'ข้ามอ่าว'], ['Tsim Sha Tsui', 'ชม skyline']],
  rows: [
    ['07:30–09:30', 'Futian → HK', '', 'ทางเลือกหลัก: รถไฟ HSR Futian → West Kowloon (จองไป–กลับ) เดินเชื่อม Austin → Tuen Ma Line ไป Diamond Hill → Kwun Tong Line ไป Wong Tai Sin เผื่อเวลาผ่านด่านและเดิน'],
    ['09:30–10:30', 'Wong Tai Sin', '黃大仙', 'ทางออก B2 ตามป้ายวัด • ไหว้พระ / ขอพร / ด้ายแดง'],
    ['10:45–12:00', 'Mong Kok', '旺角', 'Kwun Tong Line (เขียว) ลง Mong Kok • Argyle St. → Fa Yuen St. / Sneaker Street → 618 Shanghai Street'],
    ['12:00–13:15', 'Yau Ma Tei', '油麻地', 'เดินลงใต้ตาม Shanghai Street / Nathan Road ประมาณ 15–25 นาที • Old Police Station, Temple Street, Mido Cafe (มื้อกลางวัน)'],
    ['13:30–15:00', 'Central / SoHo', '中環', 'MTR Tsuen Wan Line (แดง) จาก Yau Ma Tei ไป Central • Central Market → Pottinger St. → Graham St. → Hollywood Rd. / พักคาเฟ่'],
    ['15:15–16:40', 'Wan Chai', '灣仔', 'Island Line (น้ำเงิน) ไป Wan Chai • Johnston Rd., Tai Yuen St., Blue House • เดินชมย่านเก่า; Causeway Bay เป็น Optional เท่านั้น'],
    ['16:40–17:30', 'Star Ferry', '天星小輪', 'เดินตามป้าย Wan Chai Ferry Pier • ขึ้น Star Ferry ไป Tsim Sha Tsui'],
    ['17:30–19:00', 'Tsim Sha Tsui', '尖沙咀', 'Clock Tower → Avenue of Stars → K11 MUSEA • ชมอ่าวช่วงฟ้าเปลี่ยนสี / กินเย็นตามเวลาเดินทางกลับ']
  ],
  back: 'HSR: จาก Tsim Sha Tsui ไป West Kowloon ด้วยแท็กซี่ หรือ East Tsim Sha Tsui → Austin; ไปถึงก่อนรถออก 60–90 นาที หรือไป Hung Hom ขึ้น East Rail ขบวน Lok Ma Chau (เที่ยวสุดท้ายตามตารางที่ตรวจ 21:35; อย่ารอรอบสุดท้าย) แล้วข้ามด่าน Futian • ตรวจรอบจริงในวันเดินทาง',
  links: [
    ['MTR map', 'https://www.mtr.com.hk/en/customer/services/system_map.html'],
    ['HSR timetable', 'https://www.highspeed.mtr.com.hk/en/main/index.html'],
    ['Star Ferry', 'https://www.starferry.com.hk/en/home'],
    ['Hung Hom รอบสุดท้าย', 'https://www.mtr.com.hk/en/customer/services/train_service_index.html']
  ]
};

export const szGuide = {
  title: 'Shenzhen • วิธีเดินทาง',
  sub: '3, 5–7 ธ.ค. | สมมติพัก Futian ใช้ Metro และ DiDi ตามความสะดวก',
  sections: [
    { date: '2026-12-03', head: '3 ธ.ค. | Arrival & Futian', rows: [
      ['SZX → โรงแรม', '', 'Metro Line 11 จาก Airport ไป Futian / Gangxia North หรือ DiDi ถ้ามีกระเป๋าเยอะ'],
      ['COCO Park', '星河COCO Park', 'Shopping Park (Line 1/3) • เดินห้าง / มื้อเย็น Fei Da Chu']] },
    { date: '2026-12-05', head: '5 ธ.ค. | วัดและย่าน Futian', rows: [
      ['Hongfa Temple', '弘法寺 / 仙湖植物园', 'Line 2/8 ลง Xianhu Road (仙湖路) • เดินไปทางเข้าสวนและใช้รถรับส่งถ้าเปิดบริการ ตรวจสอบการจองก่อน'],
      ['Shenzhen Eye', '深圳之眼', 'จาก Xianhu Road นั่ง Line 2/8 ไป Gangxia North (岗厦北) • ชมสถานี / มื้อกลางวัน'],
      ['UpperHills', '深业上城', 'Line 10 ไป Donggualing (冬瓜岭) แล้วเดินต่อ หรือ DiDi จาก Shenzhen Eye'],
      ['Civic Center', '深圳市民中心', 'DiDi หรือ Metro ไป Civic Center (Line 2/4) • Lianhuashan Park เป็นทางเลือก; ไม่รับประกันการแสดงไฟ']] },
    { date: '2026-12-06', head: '6 ธ.ค. | Nanshan / Waterfront', rows: [
      ['Nantou Ancient City', '南头古城', 'Line 12 ลง Nantou Ancient City • เดินย่านเก่า 1.5–2 ชม. / หาร้านวาด Portrait หรือ Photobooth (ยังไม่ยืนยันร้าน)'],
      ['MixC World', '万象天地', 'DiDi หรือ Line 12 ไป Taoyuan → Line 1 ไป Hi-Tech Park (高新园)'],
      ['K11 ECOAST (Optional)', '太子湾', 'DiDi หรือ Line 12 ลง Taiziwan • ตัดหากเวลาไม่พอ'],
      ['3rd Chushan / Talent Park', '深圳湾万象城 / 深圳人才公园', 'ไป Houhai ด้วย Line 2/11/13 หรือ DiDi • หม้อไฟที่ MixC Shenzhen Bay (คนละห้างกับ MixC World) • ต่อไป Talent Park ด้วย DiDi/เดินตามระยะจริง หรือ Line 13']] },
    { date: '2026-12-07', head: '7 ธ.ค. | Departure', rows: [
      ['โรงแรม → SZX', '深圳宝安国际机场', '11:30 ออกจากโรงแรมโดยประมาณ • Line 11 ไป Airport หรือ DiDi • ตั้งเป้าถึงสนามบิน 13:10 ก่อนเที่ยวบิน 16:10']] }
  ],
  links: [
    ['Shenzhen Metro', 'https://www.szmc.net/'],
    ['Fairy Lake', 'https://uri.amap.com/search?keyword=%E4%BB%99%E6%B9%96%E6%A4%8D%E7%89%A9%E5%9B%AD&city=%E6%B7%B1%E5%9C%B3'],
    ['K11 ECOAST', 'https://uri.amap.com/search?keyword=K11%20ECOAST&city=%E6%B7%B1%E5%9C%B3']
  ]
};

export const routeFood = {
  sub: 'ร้านที่ตั้งใจไปและร้านสำรอง | เลือกตามคิวและเวลาเดินทาง',
  hk: [
    ['Mido Cafe', '美都餐室', '63 Temple Street, Yau Ma Tei', 'มื้อกลางวันเหมาะกับ City Walk • ชานมฮ่องกง / เฟรนช์โทสต์ / ข้าวอบ • ร้านบรรยากาศย้อนยุค'],
    ['Tsim Chai Kee', '沾仔記', '98 Wellington St., Central', 'บะหมี่เกี๊ยวกุ้ง • ทางเลือกกินเร็วเมื่อมื้อเที่ยงเลื่อนมาถึง Central • MICHELIN'],
    ['Yat Lok', '一樂燒鵝', '34–38 Stanley St., Central', 'ห่านย่างกับข้าวหรือเส้น • สำรองแทน Mido หากอยากกินจริงจัง'],
    ['Tai Cheong Bakery', '泰昌餅家', '35 Lyndhurst Terrace, Central', 'ทาร์ตไข่และของว่างระหว่างเดิน SoHo'],
    ['Tsim Sha Tsui / Kowloon', '', '', 'มื้อเย็น: cha chaan teng ใกล้ MTR หรือห้างใกล้ West Kowloon หากต้องรีบขึ้นรถไฟ']
  ],
  sz: [
    ['Fei Da Chu', '费大厨辣椒炒肉', '3 ธ.ค. COCO Park, Futian', 'หมูผัดพริกเขียวหูหนาน • ข้าว / ผักผัด • สั่งระดับเผ็ดที่รับได้'],
    ['Shenzhen Eye / UpperHills', '', '5 ธ.ค. Futian', 'เลือกติ่มซำ บะหมี่ อาหารกวางตุ้งในห้าง • คาเฟ่ UpperHills ช่วงบ่าย'],
    ['Nantou / MixC World', '', '6 ธ.ค. Nanshan', 'บะหมี่ เกี๊ยว ข้าวหมูแดง / ร้านอาหารในห้าง • เผื่อท้องสำหรับหม้อไฟ'],
    ['3rd Chushan', '三出山火锅', '6 ธ.ค. MixC Shenzhen Bay', 'หม้อไฟเสฉวน • เนื้อวัว เห็ด ผัก • สาขา 深圳湾万象城 Phase 2 Zone C L3 CL306 (ตรวจอีกครั้ง) • งบประมาณ ¥101–150/คน']
  ],
  note: 'ไม่ต้องไปทุกร้าน • HK มื้อกลางวันเลือก Mido หรือร้านใน Central เพียง 1 ร้าน • มื้อเย็นยืดหยุ่นตามรอบกลับเซินเจิ้น'
};

// city, type(food|tea|dessert), name, zh, desc, area, price, must, group(local|optional)
const F = (city, type, name, zh, desc, area, price, must = false, group = '') => ({ id: (city + '-' + name).toLowerCase().replace(/[^a-z0-9]+/g, '-'), city, type, name, zh, desc, area, price, must, group });
export const foods = [
  F('SZ', 'food', 'Fei Da Chu', '费大厨', 'หมูผัดพริกเขียว', 'K11 ECOAST', '¥60–100', true),
  F('SZ', 'food', '3rd Chushan', '三出山火锅', 'หม้อไฟเสฉวน', 'Shenzhen Bay MixC', '¥100–160', true),
  F('SZ', 'food', 'Phoenix Four Seasons', '凤凰四季椰子鸡', 'หม้อไฟไก่มะพร้าว', 'UpperHills', '¥100–150'),
  F('SZ', 'food', "Chua Lam's Dim Sum", '蔡澜点心', 'ติ่มซำ', 'MixC World', '¥60–100'),
  F('SZ', 'tea', 'A Ma Handmade', '阿嬷手作', 'ชานมโมจิ / เผือก', 'MixC World', '¥25–35', true),
  F('SZ', 'tea', 'Modern China Tea Shop', '茶颜悦色', 'ชานมครีมพีแคน', 'Shenzhen Bay MixC', '¥15–25', true),
  F('SZ', 'tea', "tea'stone", '', 'ชาจีนพรีเมียม', 'MixC World', '¥40–100'),
  F('SZ', 'tea', 'HEYTEA / CHAGEE', '喜茶 / 霸王茶姬', 'ชาผลไม้ & ชานมสด', 'หลายสาขา', '¥15–30'),
  F('SZ', 'dessert', 'Bin Ma', '彬妈糖水', 'ของหวานจีน / บัวลอยเผือก', 'Nantou Ancient City', '¥20–40', true),
  F('SZ', 'dessert', 'Da Tou Liang', '大头良', 'ปีกไก่ทอดเต้าหู้ยี้', 'Nantou Ancient City', '¥15–35'),
  F('SZ', 'dessert', 'Tai Qing', '太清凉茶', 'เฉาก๊วยสมุนไพร', 'Nantou / K11 ECOAST', '¥10–30'),
  F('HK', 'food', 'Hay Wong', '', 'ติ่มซำ', 'Mong Kok', 'HK$50–90', false, 'local'),
  F('HK', 'food', 'Prince Edward Dim Sum', '', 'ติ่มซำนึ่งสด', 'Prince Edward', 'HK$50–100', false, 'local'),
  F('HK', 'food', 'Jim Chai Kee Noodle', '', 'บะหมี่เกี๊ยวกุ้ง', 'Jordan', 'HK$40–65', false, 'local'),
  F('HK', 'food', 'Shek Kee Wonton Noodles', '', 'บะหมี่เกี๊ยว', 'Tsim Sha Tsui', 'HK$40–70', false, 'local'),
  F('HK', 'food', 'One Dim Sum', '一點心', 'ติ่มซำ', 'Prince Edward', 'HK$60–100', false, 'optional'),
  F('HK', 'food', 'Kam Wah Cafe', '金華冰廳', 'ขนมปังสับปะรด', 'Mong Kok', 'HK$35–65', false, 'optional'),
  F('HK', 'food', 'Mak Man Kee', '麥文記', 'บะหมี่เกี๊ยวกุ้ง', 'Jordan', 'HK$45–80', false, 'optional'),
  F('HK', 'food', 'Cheung Hing Kee', '祥興記', 'ซาลาเปาทอด', 'Tsim Sha Tsui', 'HK$40–70', false, 'optional'),
  F('HK', 'tea', 'Tai On Coffee & Tea', '', 'ชานม / ทาร์ตไข่', 'Yau Ma Tei', 'HK$50–100', false, 'local'),
  F('HK', 'tea', 'Jervois Cafe', '', 'ชานมฮ่องกง', 'Mong Kok', 'HK$50–100', false, 'local'),
  F('HK', 'tea', 'Mido Cafe', '美都餐室', 'คาเฟ่ย้อนยุค', 'Yau Ma Tei', 'HK$40–80', false, 'local'),
  F('HK', 'tea', 'Lan Fong Yuen', '蘭芳園', 'ชานมฮ่องกง', 'Tsim Sha Tsui', 'HK$25–45', false, 'optional'),
  F('HK', 'tea', 'Australia Dairy Company', '澳洲牛奶公司', 'ชานม / ไข่คน', 'Jordan', 'HK$45–70', false, 'optional'),
  F('HK', 'tea', 'Lam Heung Ling', '', 'ชามะนาว', 'Tsim Sha Tsui', 'HK$30–50', false, 'optional'),
  F('HK', 'dessert', 'Ki Tsui Cake Shop', '', 'ขนมเปี๊ยะ / คุกกี้', 'Mong Kok', 'HK$10–40', false, 'local'),
  F('HK', 'dessert', 'Art of Dessert', '', 'ขนมหวานจีน', 'Mong Kok', 'HK$30–50', false, 'local'),
  F('HK', 'dessert', 'Mrs Fong Dessert', '', 'ขนมนึ่งกวางตุ้ง', 'Jordan', 'HK$15–35', false, 'local'),
  F('HK', 'dessert', 'Bakehouse / Hashtag B', '', 'ทาร์ตไข่', 'Tsim Sha Tsui / Mong Kok', 'HK$15–40', false, 'optional'),
  F('HK', 'dessert', 'Kai Kai Dessert', '佳佳甜品', 'งาดำ / บัวลอย', 'Jordan', 'HK$30–50', false, 'optional'),
  F('HK', 'dessert', 'Mammy Pancake', '媽咪雞蛋仔', 'วาฟเฟิลไข่', 'Mong Kok', 'HK$25–45', false, 'optional')
];
export const foodNote = 'เส้นทาง HK: Mong Kok > Yau Ma Tei > Jordan > Tsim Sha Tsui • คิวเกิน 10–15 นาทีให้เปลี่ยนร้าน • ราคาประมาณการ • ตรวจเวลาเปิดก่อนเดินทาง';

// th, mandarin, pinyin, cantonese, jyutping
export const phrases = [
  ['สวัสดี', '你好', 'nǐ hǎo', '你好', 'nei5 hou2'],
  ['ขอบคุณ', '谢谢', 'xiè xie', '唔該 / 多謝', 'm4 goi1 / do1 ze6'],
  ['ขอโทษ / ขอทางหน่อย', '不好意思', 'bù hǎo yì si', '唔好意思', 'm4 hou2 ji3 si1'],
  ['ราคาเท่าไหร่', '多少钱？', 'duō shǎo qián?', '幾多錢？', 'gei2 do1 cin2?'],
  ['ไม่เผ็ด', '不要辣', 'bú yào là', '唔要辣', 'm4 jiu3 laat6'],
  ['เผ็ดน้อย', '微辣', 'wēi là', '少少辣', 'siu2 siu2 laat6'],
  ['ไม่กินเนื้อวัว', '我不吃牛肉', 'wǒ bù chī niú ròu', '我唔食牛肉', 'ngo5 m4 sik6 ngau4 juk6'],
  ['ขอเมนูหน่อย', '请给我菜单', 'qǐng gěi wǒ cài dān', '唔該俾個餐牌我', 'm4 goi1 bei2 go3 caan1 paai2 ngo5'],
  ['เช็คบิลด้วย', '买单', 'mǎi dān', '唔該埋單', 'm4 goi1 maai4 daan1'],
  ['จ่าย Alipay ได้ไหม', '可以用支付宝吗？', 'kě yǐ yòng zhī fù bǎo ma?', '可唔可以用支付寶？', 'ho2 m4 ho2 ji5 jung6 zi1 fu6 bou2?'],
  ['ห้องน้ำอยู่ไหน', '洗手间在哪里？', 'xǐ shǒu jiān zài nǎ lǐ?', '洗手間喺邊度？', 'sai2 sau2 gaan1 hai2 bin1 dou6?'],
  ['ไปที่นี่ (ชี้ที่อยู่)', '请带我去这里', 'qǐng dài wǒ qù zhè lǐ', '唔該去呢度', 'm4 goi1 heoi3 ni1 dou6'],
  ['สถานีรถไฟใต้ดินอยู่ไหน', '地铁站在哪里？', 'dì tiě zhàn zài nǎ lǐ?', '港鐵站喺邊度？', 'gong2 tit3 zaam6 hai2 bin1 dou6?'],
  ['ขอถุงหน่อย', '请给我一个袋子', 'qǐng gěi wǒ yí gè dài zi', '唔該俾個袋我', 'm4 goi1 bei2 go3 doi2 ngo5'],
  ['ช่วยด้วย', '救命！', 'jiù mìng!', '救命呀！', 'gau3 meng6 aa3!'],
  ['ฉันไม่สบาย ต้องไปโรงพยาบาล', '我不舒服，要去医院', 'wǒ bù shū fu, yào qù yī yuàn', '我唔舒服，要去醫院', 'ngo5 m4 syu1 fuk6, jiu3 heoi3 ji1 jyun2']
];

export const checklist = [
  ['doc', 'พาสปอร์ตอายุเหลือเกิน 6 เดือน'],
  ['doc', 'ไทย–จีน ฟรีวีซ่า 30 วัน และ HK ฟรีวีซ่า 30 วัน (ตรวจเงื่อนไขล่าสุดก่อนบิน)'],
  ['doc', 'เข้าจีน 2 ครั้ง: 3 ธ.ค. (SZX) และขากลับจาก HK 4 ธ.ค. (ด่าน Futian/West Kowloon)'],
  ['doc', 'บัตรขาเข้าจีน (Arrival card) กรอกออนไลน์หรือที่ด่าน'],
  ['doc', 'ตั๋วเครื่องบิน BKK⇄SZX และใบจองโรงแรม (มีที่อยู่ภาษาจีน)'],
  ['book', 'จองตั๋ว HSR Futian ⇄ West Kowloon (ไป–กลับ) วันที่ 4 ธ.ค.'],
  ['book', 'ตรวจการจอง/รถรับส่ง Fairy Lake (Hongfa Temple)'],
  ['app', 'Alipay / WeChat Pay ผูกบัตรต่างประเทศแล้ว'],
  ['app', 'DiDi (ใช้ผ่าน Alipay ได้) และ Amap / 高德地图'],
  ['app', 'eSIM / Roaming ที่ใช้ Google, LINE ได้ในจีนแผ่นดินใหญ่'],
  ['app', 'Octopus card หรือ Octopus ใน Apple Wallet สำหรับ HK'],
  ['money', 'เงินสด CNY และ HKD เล็กน้อยสำรอง'],
  ['pack', 'ปลั๊กแปลง: จีน (A/I) และ HK (G – 3 ขาแบบอังกฤษ)'],
  ['pack', 'Power bank (ห้ามโหลดใต้เครื่อง) + สายชาร์จ'],
  ['pack', 'เสื้อแจ็กเก็ตบาง (ธ.ค. ประมาณ 15–22°C) + รองเท้าเดินสบาย'],
  ['pack', 'ยาประจำตัว / ยาแก้เมารถ / ยาธาตุ (เผื่อหม้อไฟเผ็ด)']
];
export const checkCats = { doc: 'เอกสาร', book: 'การจอง', app: 'แอป & เน็ต', money: 'เงิน', pack: 'กระเป๋า' };

export const sos = [
  ['จีน • ตำรวจ', '110'], ['จีน • รถพยาบาล', '120'], ['จีน • ดับเพลิง', '119'],
  ['ฮ่องกง • เหตุฉุกเฉิน', '999']
];
export const sosLinks = [
  ['สถานกงสุลใหญ่ไทย ณ ฮ่องกง', 'https://hongkong.thaiembassy.org/'],
  ['สถานกงสุลใหญ่ไทย ณ กวางโจว (ดูแลเซินเจิ้น)', 'https://guangzhou.thaiembassy.org/']
];

export const places = {
  SZ: { name: 'Shenzhen', zh: '深圳', lat: 22.5431, lon: 114.0579 },
  HK: { name: 'Hong Kong', zh: '香港', lat: 22.3027, lon: 114.1772 }
};

// id, name, zh, lat, lon (WGS-84 from OpenStreetMap), days, note, route(main path)
const M = (id, name, zh, lat, lon, days, note, route = true) => ({ id, name, zh, lat, lon, days, note, route, city: lon < 114.12 || lat > 22.5 ? 'SZ' : 'HK' });
export const mapPoints = [
  M('szx', 'Shenzhen Airport (SZX)', '深圳宝安国际机场', 22.64037, 113.80308, ['2026-12-03', '2026-12-07'], 'มาถึง 15:55 • ขากลับถึง 13:10 บิน 16:10'),
  M('coco', 'COCO Park', '星河COCO Park', 22.53639, 114.04887, ['2026-12-03'], '18:00 ช้อปปิ้ง • มื้อเย็น Fei Da Chu'),
  M('futian', 'Futian Station (HSR)', '福田站', 22.54132, 114.05118, ['2026-12-04'], '07:30 HSR ไป West Kowloon'),
  M('wkl', 'West Kowloon Station', '西九龍站', 22.30621, 114.16627, ['2026-12-04'], 'ผ่าน ตม. • เดินเชื่อม Austin → Tuen Ma Line'),
  M('wts', 'Wong Tai Sin Temple', '黃大仙祠', 22.34282, 114.19355, ['2026-12-04'], '09:30 ทางออก B2 • ไหว้พระ / ขอพร'),
  M('fys', 'Fa Yuen St. / Sneaker Street', '花園街', 22.32038, 114.17092, ['2026-12-04'], '10:45 Mong Kok • Argyle St. → Fa Yuen St.'),
  M('618', '618 Shanghai Street', '618上海街', 22.31958, 114.16818, ['2026-12-04'], 'อาคารเก่า Mong Kok'),
  M('ymtps', 'Old Yau Ma Tei Police Station', '油麻地警署', 22.30953, 114.16854, ['2026-12-04'], 'เดินผ่านระหว่างทาง'),
  M('mido', 'Mido Cafe', '美都餐室', 22.31023, 114.17037, ['2026-12-04'], '12:00 มื้อกลางวัน • 63 Temple St.'),
  M('cmkt', 'Central Market', '中環街市', 22.28397, 114.15515, ['2026-12-04'], '13:30 เริ่มเดิน Central / SoHo'),
  M('tck', 'Tsim Chai Kee', '沾仔記', 22.28297, 114.15448, ['2026-12-04'], 'บะหมี่เกี๊ยวกุ้ง (สำรอง)', false),
  M('yatlok', 'Yat Lok', '一樂燒鵝', 22.28253, 114.15532, ['2026-12-04'], 'ห่านย่าง (สำรอง)', false),
  M('taicheong', 'Tai Cheong Bakery', '泰昌餅家', 22.28263, 114.15358, ['2026-12-04'], 'ทาร์ตไข่ระหว่างเดิน SoHo', false),
  M('hwr', 'Hollywood Road', '荷李活道', 22.285, 114.14911, ['2026-12-04'], 'Pottinger → Graham → Hollywood Rd.'),
  M('blue', 'Blue House', '藍屋', 22.2739, 114.17415, ['2026-12-04'], '15:30 Wan Chai ย่านเก่า'),
  M('wcpier', 'Wan Chai Ferry Pier', '灣仔碼頭', 22.28209, 114.1758, ['2026-12-04'], '17:00 Star Ferry ไป Tsim Sha Tsui'),
  M('clock', 'Clock Tower', '尖沙咀鐘樓', 22.29359, 114.16954, ['2026-12-04'], '17:30 ชมอ่าว'),
  M('aos', 'Avenue of Stars', '星光大道', 22.29415, 114.17579, ['2026-12-04'], 'วิว Victoria Harbour'),
  M('k11m', 'K11 MUSEA', 'K11 MUSEA', 22.29459, 114.17495, ['2026-12-04'], 'มื้อเย็น / แล้วกลับ West Kowloon'),
  M('hunghom', 'Hung Hom Station', '紅磡站', 22.30503, 114.18198, ['2026-12-04'], 'ขากลับสำรอง: East Rail ไป Lok Ma Chau (อย่ารอรอบสุดท้าย)', false),
  M('hongfa', 'Hongfa Temple', '弘法寺', 22.58018, 114.17729, ['2026-12-05'], '09:00 ไหว้พระ'),
  M('fairy', 'Fairy Lake Botanical Garden', '仙湖植物园', 22.58079, 114.17574, ['2026-12-05'], 'เดินชมธรรมชาติ • ตรวจการจองก่อน'),
  M('szeye', 'Shenzhen Eye (Gangxia North)', '深圳之眼 / 岗厦北站', 22.54079, 114.06274, ['2026-12-05'], '13:00 ชมสถานี / มื้อกลางวัน'),
  M('upper', 'UpperHills', '深业上城', 22.56016, 114.06512, ['2026-12-05'], '15:00 คาเฟ่ / ช้อปปิ้ง'),
  M('lianhua', 'Lianhuashan Park', '莲花山公园', 22.55663, 114.05324, ['2026-12-05'], 'Optional ก่อน Civic Center', false),
  M('civic', 'Civic Center', '深圳市民中心', 22.54637, 114.05452, ['2026-12-05'], '18:30 วิวตึกยามค่ำ'),
  M('nantou', 'Nantou Ancient City', '南头古城', 22.54035, 113.91943, ['2026-12-06'], '09:30 เดินย่านเก่า / Portrait'),
  M('mixcw', 'MixC World', '华润万象天地', 22.54493, 113.95113, ['2026-12-06'], '13:00 ช้อปปิ้ง'),
  M('k11e', 'K11 ECOAST (Optional)', 'K11 ECOAST', 22.47432, 113.91025, ['2026-12-06'], 'ตัดหากเวลาไม่พอ', false),
  M('mixcb', 'MixC Shenzhen Bay • 3rd Chushan', '深圳湾万象城', 22.5179, 113.93891, ['2026-12-06'], '17:00 หม้อไฟ Phase 2 Zone C L3'),
  M('talent', 'Shenzhen Talent Park', '深圳人才公园', 22.51366, 113.94417, ['2026-12-06'], '19:00 วิวเมือง')
];
