// Komponen navigasi utama halaman.
export default function Navbar() {
  return (
    // Elemen nav menggunakan gaya inline untuk tata letak, warna, dan jarak.
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#1e293b', color: '#fff' }}>
      {/* Nama atau merek perusahaan. */}
      <h2>TechNova</h2>
      {/* Daftar tautan navigasi utama. */}
      <ul style={{ display: 'flex', listStyle: 'none', gap: '1rem' }}>
        <li>Beranda</li>
        <li>Layanan</li>
        <li>Kontak</li>
      </ul>
    </nav>
  );
}