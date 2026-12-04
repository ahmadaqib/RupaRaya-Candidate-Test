const ANALYTICS_URL = '/api/analytics';

export async function kirimEvent(nama, data = {}) {
  try {
    const res = await fetch(ANALYTICS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama, data, waktu: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(res.statusText);
  } catch {
    console.error('[analytics] Gagal mengirim event: ANALYTICS_KEY belum diatur');
  }
}
