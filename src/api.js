export async function fetchGudang(id) {
  const res = await fetch(`/api/gudang/${encodeURIComponent(id)}`);
  if (!res.ok) {
    throw new Error(`Gagal memuat gudang ${id} (${res.status})`);
  }
  return res.json();
}
