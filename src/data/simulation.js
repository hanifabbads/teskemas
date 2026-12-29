import { ASSETS } from './content.js';

export const SIM_SAMPLES = [
  { url: ASSETS.pouchOrangeSm, name: 'Contoh', sample: true },
  { url: ASSETS.pouchBlueSm, name: 'Contoh', sample: true },
];

export const SIM_THEMES = [
  {
    key: 'premium',
    label: 'Terlihat premium',
    chip: 'Kelihatan premium',
    trait: 'kesan premiumnya',
    words: ['premium', 'elegan', 'berkelas', 'mahal', 'mewah', 'hadiah', 'oleh-oleh'],
    answers: [
      'kelihatan lebih premium',
      'elegan dan berkelas',
      'cocok buat hadiah',
      'kelihatan mahal',
      'berkelas',
      'cocok buat oleh-oleh',
      'tampilannya mewah',
      'elegan',
    ],
  },
  {
    key: 'sehat',
    label: 'Kesan sehat dan alami',
    chip: 'Terasa alami',
    trait: 'kesan sehat dan alaminya',
    words: ['sehat', 'alami', 'natural', 'kalem', 'segar'],
    answers: [
      'kesannya produk sehat',
      'terasa alami',
      'kalem dan natural',
      'kelihatan sehat',
      'terasa segar',
    ],
  },
  {
    key: 'jelas',
    label: 'Tulisan jelas dan rapi',
    chip: 'Tulisannya jelas',
    trait: 'tulisannya yang jelas',
    words: ['jelas', 'baca', 'rapi', 'bersih', 'simpel', 'minimalis', 'tulisan'],
    answers: [
      'mereknya gampang dibaca',
      'rapi dan bersih',
      'simpel',
      'namanya jelas',
      'minimalis',
      'tidak ramai, rapi',
    ],
  },
  {
    key: 'mencolok',
    label: 'Warna mencolok di rak',
    chip: 'Warnanya mencolok',
    trait: 'warnanya yang mencolok',
    words: ['mencolok', 'cerah', 'eye catching', 'jauh', 'menarik', 'warna', 'kelihatan di rak'],
    answers: [
      'warnanya mencolok',
      'langsung kelihatan di rak',
      'cerah',
      'menarik dari jauh',
      'eye catching',
    ],
  },
  {
    key: 'rasa',
    label: 'Menggugah selera',
    chip: 'Bikin ingin mencoba',
    trait: 'tampilannya yang menggugah selera',
    words: ['rasa', 'lapar', 'enak', 'jajan', 'mencoba', 'nyoba', 'selera'],
    answers: ['bikin lapar', 'kesannya enak', 'jadi ingin mencoba'],
  },
  {
    key: 'unik',
    label: 'Unik dan beda',
    chip: 'Beda dari yang lain',
    trait: 'tampilannya yang unik',
    words: ['unik', 'beda', 'seru', 'lucu'],
    answers: ['beda dari yang lain', 'desainnya unik'],
  },
  {
    key: 'lain',
    label: 'Alasan lain',
    trait: 'alasan lainnya',
    words: [],
    answers: [],
  },
];

export const SIM_STEP_LABELS = ['Unggah', 'Pilih', 'Kelompokkan', 'Hasil'];

export function simThemeOf(reason) {
  const text = reason.toLowerCase();
  return (SIM_THEMES.find((t) => t.words.some((w) => text.includes(w))) || SIM_THEMES[6]).key;
}

export function buildSimData({ simA, simB, simPick, simReason }) {
  const fixed = simA.sample && simB.sample;
  const rank = SIM_THEMES.map((_, i) => (fixed ? i : Math.random() * 6));
  const answers = SIM_THEMES.flatMap((t, i) =>
    t.answers.map((reason) => ({
      reason,
      order: rank[i] + (fixed ? 0 : Math.random() * 2.5),
    }))
  );
  const countB = fixed ? 19 : 8 + Math.floor(Math.random() * 14);
  const list = answers
    .sort((a, b) => a.order - b.order)
    .map(({ reason }, i) => ({ reason, choice: i < countB ? 'B' : 'A', mine: false }));
  const reason = simReason.trim();
  list.push({ reason: reason || 'tanpa alasan tertulis', choice: simPick, mine: true });
  const mixed = list
    .map((x) => [x.mine ? -1 : Math.random(), x])
    .sort((a, b) => a[0] - b[0]);
  return mixed.map(([, x], id) => ({
    ...x,
    id,
    theme: x.mine && !reason ? 'lain' : simThemeOf(x.reason),
  }));
}

export function computeSimResult(data) {
  const total = data.length;
  const votesA = data.filter((x) => x.choice === 'A').length;
  const pctA = Math.round((votesA / total) * 100);
  const pctB = 100 - pctA;
  const groups = SIM_THEMES.map((t) => {
    const items = data.filter((x) => x.theme === t.key);
    const a = items.filter((x) => x.choice === 'A').length;
    return { ...t, items, a, b: items.length - a };
  })
    .filter((g) => g.items.length)
    .sort((x, y) => Number(x.key === 'lain') - Number(y.key === 'lain') || y.items.length - x.items.length);
  return {
    total,
    votesA,
    votesB: total - votesA,
    pctA,
    pctB,
    gap: Math.abs(pctA - pctB),
    tie: pctA === pctB,
    winner: pctA > pctB ? 'A' : 'B',
    groups,
  };
}
