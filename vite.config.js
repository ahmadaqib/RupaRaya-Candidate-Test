import { defineConfig } from 'vite';
import { ambilGudang } from './server/data.js';

function kirimJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
}

function apiGudang(req, res) {
  const id = decodeURIComponent(req.url.split('?')[0].replace(/^\/+/, ''));
  const gudang = ambilGudang(id);
  if (!gudang) {
    kirimJson(res, 404, { pesan: `Gudang "${id}" tidak ditemukan` });
    return;
  }
  const jeda = 200 + Math.random() * 1300;
  setTimeout(() => kirimJson(res, 200, gudang), jeda);
}

function apiTiruan() {
  return {
    name: 'api-tiruan',
    configureServer(server) {
      server.middlewares.use('/api/gudang', apiGudang);
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/gudang', apiGudang);
    },
  };
}

export default defineConfig({
  plugins: [apiTiruan()],
});
