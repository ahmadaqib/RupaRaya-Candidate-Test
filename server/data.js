const JUMLAH_KOLOM = 50;
const JUMLAH_BARIS = 40;

const GUDANG = [
  { id: 'makassar', nama: 'Gudang Makassar', seed: 1634 },
  { id: 'maros', nama: 'Gudang Maros', seed: 15783 },
  { id: 'gowa', nama: 'Gudang Gowa', seed: 1459 },
];

const KATEGORI = [
  {
    produk: ['Semen'],
    merek: ['Tonasa', 'Bosowa', 'Tiga Roda', 'Gresik', 'Padang', 'Conch'],
    ukuran: ['40 kg', '50 kg'],
  },
  {
    produk: ['Semen Putih', 'Semen Instan', 'Mortar'],
    merek: ['', 'Gresik', 'Mortar Utama', 'Lemkra'],
    ukuran: ['25 kg', '40 kg', '50 kg'],
  },
  {
    produk: ['Cat Tembok', 'Cat Kayu', 'Cat Besi', 'Cat Dasar'],
    merek: ['Avian', 'Dulux', 'Nippon', 'Jotun', 'Mowilex', 'Catylac', 'Propan', 'Vinilex'],
    ukuran: ['1 kg', '5 kg', '25 kg'],
  },
  {
    produk: ['Paku Beton', 'Paku Kayu', 'Paku Payung', 'Baut', 'Sekrup Gypsum'],
    merek: ['Golden', 'Hercules', 'Krisbow', 'Tekiro', 'Prohex'],
    ukuran: ['1 kg', '5 kg', '10 kg', '25 kg'],
  },
  {
    produk: ['Pipa PVC', 'Pipa Air', 'Talang Air'],
    merek: ['Rucika', 'Wavin', 'Maspion', 'Pralon', 'Vinilon', 'Supralon'],
    ukuran: ['1/2 inch', '3/4 inch', '1 inch', '2 inch', '3 inch', '4 inch'],
  },
  {
    produk: ['Keramik Lantai', 'Keramik Dinding', 'Granit'],
    merek: ['Roman', 'Platinum', 'Asia Tile', 'Milan', 'Mulia', 'Indogress', 'KIA'],
    ukuran: ['30x30', '40x40', '60x60'],
  },
  {
    produk: ['Besi Beton', 'Besi Hollow', 'Wiremesh'],
    merek: ['Krakatau', 'Master Steel', 'Cakra', 'Gunung Garuda'],
    ukuran: ['6 mm', '8 mm', '10 mm', '12 mm'],
  },
  {
    produk: ['Lem Kayu', 'Lem Pipa', 'Waterproofing'],
    merek: ['Fox', 'Rajawali', 'Aica Aibon', 'No Drop', 'Aquaproof', 'Dextone'],
    ukuran: ['1 kg', '4 kg', '20 kg'],
  },
  {
    produk: ['Triplek', 'Gypsum', 'Kalsiboard'],
    merek: ['Jayaboard', 'Elephant', 'Knauf', 'Sinar'],
    ukuran: ['4 mm', '9 mm', '12 mm'],
  },
  {
    produk: ['Kabel NYA', 'Kabel NYM', 'Kabel Serabut'],
    merek: ['Supreme', 'Eterna', 'Kabelindo', 'Jembo'],
    ukuran: ['1,5 mm', '2,5 mm', '4 mm'],
  },
];

function buatAcak(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pilih(acak, daftar) {
  return daftar[Math.floor(acak() * daftar.length)];
}

const KATALOG = KATEGORI.flatMap((kategori) =>
  kategori.produk.flatMap((produk) =>
    kategori.merek.flatMap((merek) =>
      kategori.ukuran.map((ukuran) => [produk, merek, ukuran].filter(Boolean).join(' ')),
    ),
  ),
);

function buatStok(acak, kapasitas) {
  const peluang = acak();
  if (peluang < 0.08) return 0;
  if (peluang < 0.28) return 1 + Math.floor(acak() * (kapasitas * 0.25 - 1));
  return Math.ceil(kapasitas * (0.25 + acak() * 0.75));
}

function buatRak(acak) {
  const rak = [];
  for (let baris = 1; baris <= JUMLAH_BARIS; baris++) {
    const blok = String.fromCharCode(65 + Math.floor((baris - 1) / 10));
    for (let kolom = 1; kolom <= JUMLAH_KOLOM; kolom++) {
      let barang = pilih(acak, KATALOG);
      if (acak() < 0.02) barang = barang.toLowerCase();
      const kapasitas = acak() < 0.0015 ? 0 : pilih(acak, [40, 60, 80, 100, 120]);
      rak.push({
        id: `${blok}-${String(kolom).padStart(2, '0')}-${String(baris).padStart(2, '0')}`,
        barang,
        stok: buatStok(acak, kapasitas),
        kapasitas,
        kolom,
        baris,
      });
    }
  }
  return rak;
}

const cache = new Map();

export function ambilGudang(id) {
  if (cache.has(id)) return cache.get(id);
  const gudang = GUDANG.find((g) => g.id === id);
  if (!gudang) return null;
  const data = { id: gudang.id, nama: gudang.nama, rak: buatRak(buatAcak(gudang.seed)) };
  cache.set(id, data);
  return data;
}
