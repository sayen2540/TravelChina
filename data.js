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
    ['Fairy Lake', 'https://www.google.com/maps/search/?api=1&query=Fairy%20Lake%20Botanical%20Garden%20Shenzhen'],
    ['K11 ECOAST', 'https://www.google.com/maps/search/?api=1&query=K11%20ECOAST%20Shenzhen']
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

// Places to visit. Facts are approximate (checked 2026-12); images: Wikimedia Commons
export const sights = [
  {"id": "civic", "city": "SZ", "area": "Futian / Lianhuashan", "name": "Shenzhen Civic Center", "zh": "深圳市民中心", "th": "ศูนย์พลเมืองเซินเจิ้น", "tags": ["ครั้งแรกควรไป", "ถ่ายรูป", "เที่ยวกลางคืน"], "desc": "อาคารหลังคาปีกนกยักษ์ใจกลางฟูเถียน กลางคืนมีโชว์ไฟบนตึกรอบจัตุรัส", "station": "Civic Center · สาย 2/4", "fee": "ฟรี", "time": "45 นาที", "hours": "จัตุรัสเปิดตลอด • โชว์ไฟช่วงหัวค่ำ (บางวัน)", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Night_of_Civic_Center_Shenzhen_from_Lianhua_Mountain.jpg/500px-Night_of_Civic_Center_Shenzhen_from_Lianhua_Mountain.jpg", "big": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Night_of_Civic_Center_Shenzhen_from_Lianhua_Mountain.jpg/3840px-Night_of_Civic_Center_Shenzhen_from_Lianhua_Mountain.jpg", "mp": "civic"},
  {"id": "lianhua", "city": "SZ", "area": "Futian / Lianhuashan", "name": "Lianhuashan Park", "zh": "莲花山公园", "th": "สวนเขาเหลียนฮวา", "tags": ["วิวเมือง", "เดินเล่น", "ฟรี / ประหยัด"], "desc": "เดินขึ้นเนินไปรูปปั้นเติ้งเสี่ยวผิง เห็นวิวตึกฟูเถียนและ Civic Center", "station": "Children's Palace / Lianhua West", "fee": "ฟรี", "time": "1–1.5 ชม.", "hours": "ประมาณ 06:00–22:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Lianhuashan_Garden.jpg/500px-Lianhuashan_Garden.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Lianhuashan_Garden.jpg", "mp": "lianhua"},
  {"id": "pingan", "city": "SZ", "area": "Futian / Lianhuashan", "name": "Ping An Finance Centre · Free Sky", "zh": "平安金融中心 云际观光层", "th": "ตึกผิงอันและจุดชมวิวชั้น 116", "tags": ["วิวเมือง", "ถ่ายรูป", "เที่ยวกลางคืน"], "desc": "ตึกสูงที่สุดในเซินเจิ้น จุดชมวิว Free Sky เห็นทั้งเมืองไปจนถึงฮ่องกงวันฟ้าใส", "station": "Futian · สาย 1/3/11", "fee": "ประมาณ ¥180–200", "time": "1 ชม.", "hours": "ประมาณ 10:00–22:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Pingan_International_Finance_Center2020.jpg/500px-Pingan_International_Finance_Center2020.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Pingan_International_Finance_Center2020.jpg", "mp": null},
  {"id": "hqb", "city": "SZ", "area": "Futian / Lianhuashan", "name": "Huaqiangbei Electronics Market", "zh": "华强北", "th": "ตลาดอิเล็กทรอนิกส์หัวเฉียงเป่ย", "tags": ["ช้อปปิ้ง", "ของแต่งมือถือ", "เดินเล่น"], "desc": "ย่านอิเล็กทรอนิกส์ใหญ่ที่สุดในโลก มีอุปกรณ์มือถือ แก็ดเจ็ต และของ DIY ราคาถูก", "station": "Huaqiang Rd · สาย 1 / Huaqiang North · สาย 2/7", "fee": "ฟรี", "time": "1–2 ชม.", "hours": "ร้านส่วนใหญ่ 10:00–19:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Huaqiangbei%26Shennan_Cross2021.jpg/500px-Huaqiangbei%26Shennan_Cross2021.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/3/34/Huaqiangbei%26Shennan_Cross2021.jpg", "mp": null},
  {"id": "fairy", "city": "SZ", "area": "Luohu / Fairy Lake", "name": "Fairy Lake Botanical Garden", "zh": "仙湖植物园", "th": "สวนพฤกษศาสตร์ทะเลสาบเซียนหู", "tags": ["ธรรมชาติ", "ถ่ายรูป", "เดินเล่น"], "desc": "สวนพฤกษศาสตร์บนเขาอู๋ถง มีทะเลสาบ สวนแคคตัส และทางเดินไปวัดหงฝ่า", "station": "Xianhu Rd (Botanical Garden) · สาย 2/8 ต่อรถบัส/แท็กซี่", "fee": "ประมาณ ¥15 (เช็กก่อนไป)", "time": "2–3 ชม.", "hours": "ประมาณ 06:00–21:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Hongfa_Temple%2C_Shenzhen_044.jpg/500px-Hongfa_Temple%2C_Shenzhen_044.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Hongfa_Temple%2C_Shenzhen_044.jpg", "mp": "fairy"},
  {"id": "hongfa", "city": "SZ", "area": "Luohu / Fairy Lake", "name": "Hongfa Temple", "zh": "弘法寺", "th": "วัดหงฝ่า", "tags": ["วัด / ไหว้พระ", "ถ่ายรูป"], "desc": "วัดพุทธใหญ่ที่สุดในเซินเจิ้น อยู่บนเนินในสวน Fairy Lake แต่งกายสุภาพ", "station": "ในสวน Fairy Lake", "fee": "ฟรี (ต้องเข้าสวน)", "time": "1 ชม.", "hours": "ประมาณ 08:00–17:30", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Hongfa_Temple%2C_Shenzhen_009.jpg/500px-Hongfa_Temple%2C_Shenzhen_009.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Hongfa_Temple%2C_Shenzhen_009.jpg", "mp": "hongfa"},
  {"id": "dafen", "city": "SZ", "area": "Longgang", "name": "Dafen Oil Painting Village", "zh": "大芬油画村", "th": "หมู่บ้านภาพวาดสีน้ำมันต้าเฟิน", "tags": ["ศิลปะ", "ช้อปปิ้ง", "ถ่ายรูป"], "desc": "ซอยเล็กเต็มไปด้วยแกลเลอรีและศิลปินวาดภาพสด สั่งวาดภาพเหมือนได้", "station": "Dafen · สาย 3", "fee": "ฟรี", "time": "1–2 ชม.", "hours": "ร้านส่วนใหญ่ 09:00–18:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/SZ_%E6%B7%B1%E5%9C%B3_%E5%A4%A7%E8%8A%AC%E6%B2%B9%E7%95%AB%E6%9D%91_Da_Fen_Oil_Painting_Village_entrance_sign_Aug-2010.JPG/500px-SZ_%E6%B7%B1%E5%9C%B3_%E5%A4%A7%E8%8A%AC%E6%B2%B9%E7%95%AB%E6%9D%91_Da_Fen_Oil_Painting_Village_entrance_sign_Aug-2010.JPG", "big": "https://upload.wikimedia.org/wikipedia/commons/c/ce/SZ_%E6%B7%B1%E5%9C%B3_%E5%A4%A7%E8%8A%AC%E6%B2%B9%E7%95%AB%E6%9D%91_Da_Fen_Oil_Painting_Village_entrance_sign_Aug-2010.JPG", "mp": null},
  {"id": "nantou", "city": "SZ", "area": "Nanshan / Shenzhen Bay", "name": "Nantou Ancient City", "zh": "南头古城", "th": "เมืองเก่าหนานโถว", "tags": ["ย่านเก่า", "คาเฟ่", "ถ่ายรูป"], "desc": "เมืองเก่าอายุกว่า 1,700 ปี ปรับเป็นซอยคาเฟ่ ร้านดีไซน์ และของกินท้องถิ่น", "station": "Zhongshan Park · สาย 1/12", "fee": "ฟรี", "time": "1.5–2 ชม.", "hours": "เดินได้ทั้งวัน • ร้านส่วนใหญ่ 10:00–22:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/%E5%8D%97%E5%A4%B4%E5%8F%A4%E5%9F%8E%E5%8D%97%E9%97%A82022.jpg/500px-%E5%8D%97%E5%A4%B4%E5%8F%A4%E5%9F%8E%E5%8D%97%E9%97%A82022.jpg", "big": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/%E5%8D%97%E5%A4%B4%E5%8F%A4%E5%9F%8E%E5%8D%97%E9%97%A82022.jpg/3840px-%E5%8D%97%E5%A4%B4%E5%8F%A4%E5%9F%8E%E5%8D%97%E9%97%A82022.jpg", "mp": "nantou"},
  {"id": "talent", "city": "SZ", "area": "Nanshan / Shenzhen Bay", "name": "Shenzhen Talent Park", "zh": "人才公园", "th": "สวนทาเลนต์ ริมอ่าวเซินเจิ้น", "tags": ["เที่ยวกลางคืน", "วิวเมือง", "ฟรี / ประหยัด"], "desc": "สวนริมน้ำ มีสะพานโค้งและวิวตึกหนานซาน กลางคืนตึกรอบอ่าวเปิดไฟสวย", "station": "Talent Park · สาย 13 / Houhai · สาย 2/11", "fee": "ฟรี", "time": "1 ชม.", "hours": "เปิดตลอด", "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Exit_C_of_Talent_Park_Station%2C_Shenzhen_Metro_%28Aug_18%2C_2023%29.jpg/960px-Exit_C_of_Talent_Park_Station%2C_Shenzhen_Metro_%28Aug_18%2C_2023%29.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Exit_C_of_Talent_Park_Station%2C_Shenzhen_Metro_%28Aug_18%2C_2023%29.jpg/960px-Exit_C_of_Talent_Park_Station%2C_Shenzhen_Metro_%28Aug_18%2C_2023%29.jpg", "mp": "talent"},
  {"id": "szbay", "city": "SZ", "area": "Nanshan / Shenzhen Bay", "name": "Shenzhen Bay Park", "zh": "深圳湾公园", "th": "สวนอ่าวเซินเจิ้น", "tags": ["ธรรมชาติ", "เดินเล่น", "ฟรี / ประหยัด"], "desc": "ทางเดินเลียบทะเลยาวหลายกิโล มองเห็นฝั่งฮ่องกง เหมาะเดินหรือปั่นจักรยานช่วงเย็น", "station": "Houhai / Hongshuwan", "fee": "ฟรี", "time": "1–2 ชม.", "hours": "เปิดตลอด", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Shenzhen_Bay_Park_-_2019-12-09_-_2.jpg/500px-Shenzhen_Bay_Park_-_2019-12-09_-_2.jpg", "big": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Shenzhen_Bay_Park_-_2019-12-09_-_2.jpg/3840px-Shenzhen_Bay_Park_-_2019-12-09_-_2.jpg", "mp": null},
  {"id": "wow", "city": "SZ", "area": "Nanshan / Shenzhen Bay", "name": "Window of the World", "zh": "世界之窗", "th": "สวนสนุกเวิลด์วินโดว์", "tags": ["ถ่ายรูป", "ครอบครัว"], "desc": "สวนจำลองสถานที่ดังทั่วโลก เช่น หอไอเฟลและพีระมิด กลางคืนมีโชว์", "station": "Window of the World · สาย 1/2", "fee": "ประมาณ ¥220", "time": "3–4 ชม.", "hours": "ประมาณ 10:00–22:00", "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/WINDOWS_OF_THE_WORLD_SHENZHEN_%2837%29.jpg/960px-WINDOWS_OF_THE_WORLD_SHENZHEN_%2837%29.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/WINDOWS_OF_THE_WORLD_SHENZHEN_%2837%29.jpg/960px-WINDOWS_OF_THE_WORLD_SHENZHEN_%2837%29.jpg", "mp": null},
  {"id": "oct", "city": "SZ", "area": "Nanshan / Shenzhen Bay", "name": "OCT Loft", "zh": "华侨城创意文化园", "th": "ย่านศิลปะ OCT Loft", "tags": ["ศิลปะ", "คาเฟ่", "ถ่ายรูป"], "desc": "โรงงานเก่าที่กลายเป็นแกลเลอรี ร้านหนังสือ และคาเฟ่ บรรยากาศชิล", "station": "Qiaocheng East · สาย 1", "fee": "ฟรี", "time": "1–1.5 ชม.", "hours": "ร้าน/แกลเลอรีส่วนใหญ่ 10:00–18:00", "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/OCT_LOFT%2C_SHENZHEN_%2852%29.jpg/960px-OCT_LOFT%2C_SHENZHEN_%2852%29.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/OCT_LOFT%2C_SHENZHEN_%2852%29.jpg/960px-OCT_LOFT%2C_SHENZHEN_%2852%29.jpg", "mp": null},
  {"id": "peak", "city": "HK", "area": "Central / Sheung Wan", "name": "Victoria Peak", "zh": "太平山顶", "th": "วิคตอเรียพีค", "tags": ["ครั้งแรกควรไป", "วิวเมือง", "เที่ยวกลางคืน"], "desc": "จุดชมวิวอ่าววิคตอเรียมุมสูง ขึ้นด้วย Peak Tram หรือรถบัส 15 ไปช่วงพระอาทิตย์ตก", "station": "Central · Peak Tram Garden Road", "fee": "Peak Tram ไป-กลับประมาณ HK$88", "time": "2–3 ชม.", "hours": "Peak Tram ประมาณ 07:30–23:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/High_West_and_Victoria_Peak_from_Victoria_Gap_%28crop1%29.jpg/500px-High_West_and_Victoria_Peak_from_Victoria_Gap_%28crop1%29.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/7/7d/High_West_and_Victoria_Peak_from_Victoria_Gap_%28crop1%29.jpg", "mp": null},
  {"id": "escalator", "city": "HK", "area": "Central / Sheung Wan", "name": "Central–Mid-Levels Escalator", "zh": "中環至半山自動扶梯", "th": "บันไดเลื่อนที่ยาวที่สุดในโลก", "tags": ["เดินเล่น", "ถ่ายรูป", "ฟรี / ประหยัด"], "desc": "บันไดเลื่อนกลางแจ้งยาว 800 ม. ผ่าน SoHo มีบาร์และร้านอาหารสองข้างทาง", "station": "Central · Exit D2", "fee": "ฟรี", "time": "30–45 นาที", "hours": "06:00–24:00 (เช้าลง / สายขึ้น)", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Central-Mid-Levels_Escalator_and_Walkway_System_2017.jpg/500px-Central-Mid-Levels_Escalator_and_Walkway_System_2017.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Central-Mid-Levels_Escalator_and_Walkway_System_2017.jpg", "mp": null},
  {"id": "taikwun", "city": "HK", "area": "Central / Sheung Wan", "name": "Tai Kwun", "zh": "大館", "th": "ไท่ขวั่น (สถานีตำรวจเก่า)", "tags": ["ศิลปะ", "ประวัติศาสตร์", "ถ่ายรูป"], "desc": "สถานีตำรวจและคุกเก่าปรับเป็นศูนย์ศิลปะ มีนิทรรศการ ร้านอาหาร และลานกว้าง", "station": "Central · Exit D2 + บันไดเลื่อน", "fee": "ฟรี (บางนิทรรศการเสียเงิน)", "time": "1–1.5 ชม.", "hours": "ประมาณ 08:00–23:00", "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Tai_Kwun_Police_Headquarters_Block_201806.jpg/960px-Tai_Kwun_Police_Headquarters_Block_201806.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Tai_Kwun_Police_Headquarters_Block_201806.jpg/960px-Tai_Kwun_Police_Headquarters_Block_201806.jpg", "mp": null},
  {"id": "pmq", "city": "HK", "area": "Central / Sheung Wan", "name": "PMQ", "zh": "元創方", "th": "PMQ ย่านดีไซน์", "tags": ["ช้อปปิ้ง", "ศิลปะ", "ถ่ายรูป"], "desc": "หอพักตำรวจเก่าที่เป็นร้านดีไซเนอร์ท้องถิ่น ของฝากแฮนด์เมด อยู่ใกล้ Hollywood Road", "station": "Sheung Wan / Central", "fee": "ฟรี", "time": "1 ชม.", "hours": "อาคาร 07:00–23:00 • ร้านส่วนใหญ่ 11:00–20:00", "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/HK_Sheung_Wan_PMQ_Aberdeen_Street_courtyard_night_Dec-2015_DSC.JPG/960px-HK_Sheung_Wan_PMQ_Aberdeen_Street_courtyard_night_Dec-2015_DSC.JPG", "big": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/HK_Sheung_Wan_PMQ_Aberdeen_Street_courtyard_night_Dec-2015_DSC.JPG/960px-HK_Sheung_Wan_PMQ_Aberdeen_Street_courtyard_night_Dec-2015_DSC.JPG", "mp": null},
  {"id": "manmo", "city": "HK", "area": "Central / Sheung Wan", "name": "Man Mo Temple", "zh": "文武廟", "th": "วัดหมานโหมว", "tags": ["วัด / ไหว้พระ", "ประวัติศาสตร์"], "desc": "วัดเก่าบน Hollywood Road มีขดธูปแขวนเต็มเพดาน บรรยากาศเป็นเอกลักษณ์", "station": "Sheung Wan · Exit A2", "fee": "ฟรี", "time": "30 นาที", "hours": "ประมาณ 08:00–18:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Man_Mo_Temple%2C_1847-62%2C_Sheung_Wan%2C_Hong_Kong_%2817%29_%2832748033042%29.jpg/500px-Man_Mo_Temple%2C_1847-62%2C_Sheung_Wan%2C_Hong_Kong_%2817%29_%2832748033042%29.jpg", "big": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Man_Mo_Temple%2C_1847-62%2C_Sheung_Wan%2C_Hong_Kong_%2817%29_%2832748033042%29.jpg/3840px-Man_Mo_Temple%2C_1847-62%2C_Sheung_Wan%2C_Hong_Kong_%2817%29_%2832748033042%29.jpg", "mp": "hwr"},
  {"id": "starferry", "city": "HK", "area": "Tsim Sha Tsui / West Kowloon", "name": "Star Ferry", "zh": "天星小輪", "th": "เรือสตาร์เฟอร์รี่", "tags": ["ครั้งแรกควรไป", "วิวเมือง", "ฟรี / ประหยัด"], "desc": "นั่งเรือข้ามอ่าววิคตอเรียแบบดั้งเดิม เห็นวิวตึกเกาะฮ่องกงในราคาไม่กี่ดอลลาร์", "station": "Tsim Sha Tsui Pier / Central Pier 7 / Wan Chai Pier", "fee": "ประมาณ HK$4–6 (แตะ Octopus)", "time": "10 นาที", "hours": "ประมาณ 06:30–23:30", "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Star_Ferry%2C_Victoria_Harbour_%2831002395685%29.jpg/960px-Star_Ferry%2C_Victoria_Harbour_%2831002395685%29.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Star_Ferry%2C_Victoria_Harbour_%2831002395685%29.jpg/960px-Star_Ferry%2C_Victoria_Harbour_%2831002395685%29.jpg", "mp": "wcpier"},
  {"id": "aos", "city": "HK", "area": "Tsim Sha Tsui / West Kowloon", "name": "Avenue of Stars", "zh": "星光大道", "th": "ถนนแห่งดวงดาว", "tags": ["เที่ยวกลางคืน", "ถ่ายรูป", "ฟรี / ประหยัด"], "desc": "ทางเดินริมอ่าว มีรูปปั้นบรูซ ลี ช่วง 20:00 มีโชว์ A Symphony of Lights", "station": "East Tsim Sha Tsui · Exit J", "fee": "ฟรี", "time": "45 นาที", "hours": "เปิดตลอด • โชว์แสงสี 20:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Avenue_of_Stars_201901.jpg/500px-Avenue_of_Stars_201901.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/0/06/Avenue_of_Stars_201901.jpg", "mp": "aos"},
  {"id": "mplus", "city": "HK", "area": "Tsim Sha Tsui / West Kowloon", "name": "M+ Museum", "zh": "M+", "th": "พิพิธภัณฑ์ M+", "tags": ["ศิลปะ", "วิวเมือง"], "desc": "พิพิธภัณฑ์ศิลปะร่วมสมัยริมน้ำ West Kowloon ดาดฟ้ามีวิวเกาะฮ่องกง", "station": "Kowloon / Austin · Exit E", "fee": "ประมาณ HK$120", "time": "2 ชม.", "hours": "ประมาณ 10:00–18:00 (ศุกร์ถึง 22:00) • ปิดวันจันทร์", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/WKCD_M%2B%2C_2021.11.jpg/500px-WKCD_M%2B%2C_2021.11.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/1/1e/WKCD_M%2B%2C_2021.11.jpg", "mp": null},
  {"id": "palace", "city": "HK", "area": "Tsim Sha Tsui / West Kowloon", "name": "Hong Kong Palace Museum", "zh": "香港故宮文化博物館", "th": "พิพิธภัณฑ์พระราชวังฮ่องกง", "tags": ["ประวัติศาสตร์", "ศิลปะ"], "desc": "โบราณวัตถุจากพระราชวังต้องห้ามปักกิ่ง อยู่ใกล้ M+ ไปวันเดียวกันได้", "station": "Kowloon / Austin · Exit F", "fee": "ประมาณ HK$60", "time": "2 ชม.", "hours": "ประมาณ 10:00–18:00 • ปิดวันอังคาร", "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/HK_YTM_%E8%A5%BF%E4%B9%9D%E9%BE%8D%E6%96%87%E5%8C%96%E5%8D%80_West_Kowloon_Cultural_District_%E5%8D%9A%E7%89%A9%E9%A4%A8%E9%81%93_Museum_Drive_HKPM_%E9%A6%99%E6%B8%AF%E6%95%85%E5%AE%AE%E6%96%87%E5%8C%96%E5%8D%9A%E7%89%A9%E9%A4%A8_Hong_Kong_Palace_Museum_front_facade_n_%E5%89%8D%E5%9C%B0%E5%BB%A3%E5%A0%B4_square_July_2022_Px3_03.jpg/960px-thumbnail.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/HK_YTM_%E8%A5%BF%E4%B9%9D%E9%BE%8D%E6%96%87%E5%8C%96%E5%8D%80_West_Kowloon_Cultural_District_%E5%8D%9A%E7%89%A9%E9%A4%A8%E9%81%93_Museum_Drive_HKPM_%E9%A6%99%E6%B8%AF%E6%95%85%E5%AE%AE%E6%96%87%E5%8C%96%E5%8D%9A%E7%89%A9%E9%A4%A8_Hong_Kong_Palace_Museum_front_facade_n_%E5%89%8D%E5%9C%B0%E5%BB%A3%E5%A0%B4_square_July_2022_Px3_03.jpg/960px-thumbnail.jpg", "mp": null},
  {"id": "temple", "city": "HK", "area": "Tsim Sha Tsui / West Kowloon", "name": "Temple Street Night Market", "zh": "廟街夜市", "th": "ตลาดกลางคืนเทมเปิลสตรีท", "tags": ["เที่ยวกลางคืน", "สตรีทฟู้ด", "ช้อปปิ้ง"], "desc": "ตลาดกลางคืนเก่าแก่ของเกาลูน มีของกินริมทาง แผงหมอดู และของที่ระลึก", "station": "Jordan · Exit A / Yau Ma Tei · Exit C", "fee": "ฟรี", "time": "1 ชม.", "hours": "ประมาณ 18:00–24:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/GateOfTempleInHongKong.jpg/500px-GateOfTempleInHongKong.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/a/a6/GateOfTempleInHongKong.jpg", "mp": null},
  {"id": "fys", "city": "HK", "area": "Mong Kok / Sham Shui Po", "name": "Sneaker Street (Fa Yuen Street)", "zh": "花園街", "th": "ถนนรองเท้า ฟาหยวน", "tags": ["ช้อปปิ้ง", "รองเท้า"], "desc": "ร้านรองเท้ากีฬาเรียงยาวหลายสิบร้าน มักมีรุ่นและสีที่หาในไทยยาก", "station": "Mong Kok · Exit D3 / Prince Edward · Exit B2", "fee": "ฟรี", "time": "1 ชม.", "hours": "ประมาณ 11:00–22:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Fa_Yuen_Street_201405.jpg/500px-Fa_Yuen_Street_201405.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Fa_Yuen_Street_201405.jpg", "mp": "fys"},
  {"id": "ladies", "city": "HK", "area": "Mong Kok / Sham Shui Po", "name": "Ladies' Market", "zh": "女人街", "th": "ตลาดเลดี้ส์มาร์เก็ต", "tags": ["ช้อปปิ้ง", "ต่อราคา"], "desc": "แผงลอยยาว 1 กม. เสื้อผ้า ของที่ระลึก เคสมือถือ ต่อราคาได้", "station": "Mong Kok · Exit E2", "fee": "ฟรี", "time": "1 ชม.", "hours": "ประมาณ 12:00–23:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Tung_Choi_Street_201705.JPG/500px-Tung_Choi_Street_201705.JPG", "big": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Tung_Choi_Street_201705.JPG", "mp": null},
  {"id": "ssp", "city": "HK", "area": "Mong Kok / Sham Shui Po", "name": "Sham Shui Po", "zh": "深水埗", "th": "ย่านซัมซุยโป", "tags": ["ย่านเก่า", "สตรีทฟู้ด", "ช้อปปิ้ง"], "desc": "ย่านท้องถิ่นแท้ ตลาดผ้า อุปกรณ์อิเล็กทรอนิกส์ และร้านติ่มซำมิชลินราคาถูก", "station": "Sham Shui Po · สาย Tsuen Wan", "fee": "ฟรี", "time": "1.5–2 ชม.", "hours": "ร้านส่วนใหญ่ 10:00–20:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/HK_Sham_Shui_Po_2009.jpg/500px-HK_Sham_Shui_Po_2009.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/b/b3/HK_Sham_Shui_Po_2009.jpg", "mp": null},
  {"id": "wts", "city": "HK", "area": "Kowloon East", "name": "Wong Tai Sin Temple", "zh": "黃大仙祠", "th": "วัดหวังต้าเซียน", "tags": ["วัด / ไหว้พระ", "ครั้งแรกควรไป"], "desc": "วัดดังของฮ่องกง คนนิยมมาขอพรและเสี่ยงเซียมซี ออกจากสถานีแล้วถึงเลย", "station": "Wong Tai Sin · Exit B2", "fee": "ฟรี", "time": "1 ชม.", "hours": "ประมาณ 07:00–17:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/HK_WongTaiSinTemple.JPG/500px-HK_WongTaiSinTemple.JPG", "big": "https://upload.wikimedia.org/wikipedia/commons/2/2e/HK_WongTaiSinTemple.JPG", "mp": "wts"},
  {"id": "chilin", "city": "HK", "area": "Kowloon East", "name": "Chi Lin Nunnery & Nan Lian Garden", "zh": "志蓮淨苑 · 南蓮園池", "th": "สำนักชีฉีหลินและสวนหนานเหลียน", "tags": ["วัด / ไหว้พระ", "สวนจีน", "ถ่ายรูป"], "desc": "วัดไม้สไตล์ราชวงศ์ถังกับสวนจีนมีศาลาทอง ห่างจาก Wong Tai Sin 1 สถานี", "station": "Diamond Hill · Exit C2", "fee": "ฟรี", "time": "1 ชม.", "hours": "วัด ~09:00–16:30 • สวน ~07:00–21:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Chi_Lin_Nunnery_%282037672635%29.jpg/500px-Chi_Lin_Nunnery_%282037672635%29.jpg", "big": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Chi_Lin_Nunnery_%282037672635%29.jpg", "mp": null},
  {"id": "blue", "city": "HK", "area": "Wan Chai", "name": "Blue House", "zh": "藍屋", "th": "บ้านสีฟ้า (Blue House)", "tags": ["ประวัติศาสตร์", "ถ่ายรูป"], "desc": "ตึกแถวเก่ายุคอาณานิคมทาสีฟ้าสด ใกล้ร้านเก่าและตลาดในหวันไจ๋", "station": "Wan Chai · Exit A3", "fee": "ฟรี", "time": "30 นาที", "hours": "ภายนอกดูได้ตลอด • ห้องนิทรรศการ ~10:00–18:00", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Blue_House%2C_Hong_Kong.jpg/500px-Blue_House%2C_Hong_Kong.jpg", "big": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Blue_House%2C_Hong_Kong.jpg/3840px-Blue_House%2C_Hong_Kong.jpg", "mp": "blue"},
  {"id": "buddha", "city": "HK", "area": "Lantau", "name": "Tian Tan Buddha (Big Buddha)", "zh": "天壇大佛", "th": "พระใหญ่เทียนถาน", "tags": ["วัด / ไหว้พระ", "วิวธรรมชาติ"], "desc": "พระพุทธรูปสำริดองค์ใหญ่บนเขา Ngong Ping ขึ้นกระเช้า Ngong Ping 360 จาก Tung Chung ใช้เวลาครึ่งวัน", "station": "Tung Chung · Exit B + กระเช้า", "fee": "ฟรี (กระเช้าเสียเงิน)", "time": "ครึ่งวัน", "hours": "ประมาณ 10:00–17:30", "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Tian_Tan_Buddha_2023081302.jpg/500px-Tian_Tan_Buddha_2023081302.jpg", "big": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Tian_Tan_Buddha_2023081302.jpg/3840px-Tian_Tan_Buddha_2023081302.jpg", "mp": null}
];

// Curated multi-stop routes built from `sights` ids
export const sightRoutes = [
  { id: 'r-futian', city: 'SZ', name: 'ฟูเถียนครึ่งวัน • วิวเมืองใจกลางเซินเจิ้น', desc: 'เดินขึ้นเขาเหลียนฮวาดูวิว ลงมาจัตุรัส Civic Center ขึ้นตึกผิงอัน แล้วจบที่หัวเฉียงเป่ย', stops: ['lianhua', 'civic', 'pingan', 'hqb'] },
  { id: 'r-nanshan', city: 'SZ', name: 'หนานซาน • เมืองเก่า ศิลปะ และริมอ่าวยามค่ำ', desc: 'เริ่มที่เมืองเก่าหนานโถว แวะ OCT Loft แล้วไปเดินเล่นริมอ่าวจนถึงไฟกลางคืนที่ Talent Park', stops: ['nantou', 'oct', 'szbay', 'talent'] },
  { id: 'r-luohu', city: 'SZ', name: 'ธรรมชาติและวัดบนเขาอู๋ถง', desc: 'สวนพฤกษศาสตร์ Fairy Lake แล้วเดินขึ้นวัดหงฝ่า เหมาะช่วงเช้าอากาศเย็น', stops: ['fairy', 'hongfa'] },
  { id: 'r-central', city: 'HK', name: 'Central & Sheung Wan • ย่านเก่าถึงยอดเขา', desc: 'วัดหมานโหมว PMQ และ Tai Kwun แล้วขึ้นบันไดเลื่อน ปิดท้ายด้วยวิวพระอาทิตย์ตกที่ The Peak', stops: ['manmo', 'pmq', 'taikwun', 'escalator', 'peak'] },
  { id: 'r-kowloon', city: 'HK', name: 'West Kowloon & TST • พิพิธภัณฑ์ถึงโชว์แสงสี', desc: 'พิพิธภัณฑ์พระราชวังและ M+ ช่วงกลางวัน เดินริมอ่าวรอโชว์ 20:00 แล้วไปตลาดกลางคืน', stops: ['palace', 'mplus', 'aos', 'temple'] },
  { id: 'r-temples', city: 'HK', name: 'วัดดังและช้อปปิ้งมงก๊ก', desc: 'ไหว้พระวัดหวังต้าเซียนและสำนักชีฉีหลินช่วงเช้า บ่ายช้อปถนนรองเท้าและเลดี้ส์มาร์เก็ต', stops: ['wts', 'chilin', 'fys', 'ladies'] }
];
