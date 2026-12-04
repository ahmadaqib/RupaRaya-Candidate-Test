import { fetchGudang } from './api.js';
import { tampilkanRak, saatRakDipilih, infoRender } from './scene.js';
import { kirimEvent } from './analytics.js';

export const DAFTAR_GUDANG = [
  { id: 'makassar', nama: 'Gudang Makassar' },
  { id: 'maros', nama: 'Gudang Maros' },
  { id: 'gowa', nama: 'Gudang Gowa' },
];

const elemen = {};

export function pasangUI() {
  elemen.select = document.querySelector('#pilih-gudang');
  elemen.cari = document.querySelector('#cari-barang');
  elemen.judul = document.querySelector('#judul');
  elemen.detail = document.querySelector('#detail');
  elemen.status = document.querySelector('#status');

  for (const gudang of DAFTAR_GUDANG) {
    elemen.select.add(new Option(gudang.nama, gudang.id));
  }

  const select = elemen.select;
  select.addEventListener('change', async () => {
    kirimEvent('ganti_gudang', { gudang: select.value });
    const data = await fetchGudang(select.value);
    tampilkanRak(data.rak);
    tampilkanJudul(data.nama);
  });

  saatRakDipilih(tampilkanDetail);
  perbaruiStatus();
  setInterval(perbaruiStatus, 500);
}

export function tampilkanJudul(nama) {
  elemen.judul.textContent = `Menampilkan: ${nama}`;
}

function labelStok(rak) {
  if (rak.stok === 0) return '<span class="label label-habis">Habis</span>';
  if (rak.stok < rak.kapasitas * 0.25) return '<span class="label label-menipis">Stok menipis</span>';
  return '';
}

function tampilkanDetail(rak) {
  elemen.detail.innerHTML = `
    <h2>Rak ${rak.id}</h2>
    <dl>
      <dt>Barang</dt><dd class="barang"></dd>
      <dt>Stok</dt><dd>${rak.stok}</dd>
      <dt>Kapasitas</dt><dd>${rak.kapasitas}</dd>
    </dl>
    ${labelStok(rak)}
  `;
  elemen.detail.querySelector('.barang').textContent = rak.barang;
}

function perbaruiStatus() {
  const info = infoRender();
  elemen.status.textContent = [
    `FPS: ${info.fps.toFixed(0)}`,
    `Draw call: ${info.drawCall.toLocaleString('id-ID')}`,
    `Geometri: ${info.geometri.toLocaleString('id-ID')}`,
  ].join('   |   ');
}
