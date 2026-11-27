import { asset } from '../lib/asset';

const img = (dir, name) => asset(`images/${dir}/${name}.jpg`);

const renwenTitles = {
  image1: '人像 · 广角',
  image2: '人像 · 长焦',
  image3: '人像 · 抬头',
  image4: '人像 · 眼神光',
};

const fengguangTitles = {
  image5: '古今交融',
  image6: '云层',
  image7: '城市风光',
  image8: '古今对比',
  image9: '花团锦簇',
  image10: '哈曼蓝',
  image11: '中轴线',
  image12: '日出',
  image13: '角楼',
  image14: '风力发电机',
  image15: '幽静',
  image16: '纪实',
};

const renwenBases = [
  '000005',
  '000037',
  '000039',
  '000046',
  '000047',
  '000049',
  '000051',
  '000052',
  '000053',
  '000060',
  '000063',
  '000820280029',
  'image1',
  'image2',
  'image3',
  'image4',
];

const fengguangBases = [
  '000002',
  '000003',
  '000005',
  '000039',
  '000040',
  '000041',
  '000042',
  '000044',
  '000046',
  '000049',
  '000050',
  '000053',
  '000054',
  '000055',
  '000056',
  '000057',
  '000060',
  '000063',
  '000064',
  '000820280022',
  '100340140012',
  '100340140013',
  '100340140016',
  '100340140021',
  '100340140023',
  '100340140025',
  '100340140031',
  '1234',
  'image5',
  'image6',
  'image7',
  'image8',
  'image9',
  'image10',
  'image11',
  'image12',
  'image13',
  'image14',
  'image15',
  'image16',
];

const pad = (n) => String(n).padStart(2, '0');

const makeItems = (dir, bases, titles) =>
  bases.map((base, index) => {
    const known = titles[base];
    const label = dir === 'renwen' ? '人文' : '风光';
    return {
      src: img(dir, base),
      title: known || `${label} · ${pad(index + 1)}`,
      alt: known || `${label} · ${pad(index + 1)}`,
    };
  });

export const humanities = makeItems('renwen', renwenBases, renwenTitles);
export const landscape = makeItems('fengguang', fengguangBases, fengguangTitles);

export const treasure = Array.from({ length: 10 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0');
  const key = `treasure${n}`;
  const label = `藏宝 · ${i + 1}`;
  return {
    src: asset(`images/zangbaodui/${key}.jpg`),
    title: label,
    alt: label,
  };
});
