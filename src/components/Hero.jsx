// Komponen pembuka utama yang menonjolkan tawaran perusahaan.
export default function Hero() {
  return (
    // Bagian hero menampilkan judul, deskripsi singkat, dan ajakan bertindak.
    <section style={{ textAlign: 'center', padding: '4rem 1rem', background: '#f1f5f9' }}>
      <h1>Solusi Digital Terdepan untuk Bisnis Anda</h1>
      <p>Kami membantu transformasi digital perusahaan Anda dengan teknologi modern.</p>
      <button style={{ padding: '0.5rem 1rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px' }}>
        Pelajari Lebih Lanjut
      </button>
    </section>
  );
}