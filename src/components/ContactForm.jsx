// Mengimpor hook React untuk menyimpan dan memperbarui data formulir.
import { useState } from 'react';

// Komponen formulir kontak beserta proses pengirimannya.
export default function ContactForm() {
  // Menyimpan nilai setiap kolom formulir.
  const [formData, setFormData] = useState({ nama: '', email: '', pesan: '' });
  // Menandai apakah formulir sudah berhasil dikirim.
  const [submitted, setSubmitted] = useState(false);

  // Memperbarui nilai field formulir sesuai nama field yang diubah.
  const handleChange = (e) => {
    const { name, value } = e.target;
    // Menggabungkan data lama dengan nilai field yang baru.
    setFormData({ ...formData, [name]: value });
  };

  // Memproses pengiriman formulir dan mencegah reload halaman.
  const handleSubmit = (e) => {
    e.preventDefault();
    // Mengirim formulir hanya jika seluruh kolom telah diisi.
    if (formData.nama && formData.email && formData.pesan) {
      setSubmitted(true);
    } else {
      // Memberi tahu pengguna jika masih ada kolom yang kosong.
      alert('Mohon isi semua kolom!');
    }
  };

  return (
    <section style={{ maxWidth: '400px', margin: '2rem auto', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Hubungi Kami</h2>
      {/* Menampilkan pesan sukses atau formulir berdasarkan status pengiriman. */}
      {submitted ? (
        <div style={{ color: 'green', padding: '1rem' }}>
          <h3>Terima kasih, {formData.nama}!</h3>
          <p>Pesan Anda telah kami terima. Kami akan menghubungi ke {formData.email}.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="text" name="nama" placeholder="Nama Lengkap" value={formData.nama} onChange={handleChange} />
          <input type="email" name="email" placeholder="Email Perusahaan" value={formData.email} onChange={handleChange} />
          <textarea name="pesan" placeholder="Pesan Konsultasi" value={formData.pesan} onChange={handleChange} />
          <button type="submit" style={{ background: '#2563eb', color: '#fff', padding: '0.5rem', border: 'none' }}>
            Kirim Pesan
          </button>
        </form>
      )}
    </section>
  );
}