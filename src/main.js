import './style.css';
import { buatScene, tampilkanRak } from './scene.js';
import { pasangUI, tampilkanJudul, DAFTAR_GUDANG } from './ui.js';
import { fetchGudang } from './api.js';
import { kirimEvent } from './analytics.js';

buatScene(document.querySelector('#kanvas'));
pasangUI();
kirimEvent('aplikasi_dimuat');

const data = await fetchGudang(DAFTAR_GUDANG[0].id);
tampilkanRak(data.rak);
tampilkanJudul(data.nama);
