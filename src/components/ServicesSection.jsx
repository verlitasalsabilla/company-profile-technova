// Mengimpor kartu layanan agar setiap layanan dapat ditampilkan secara terpisah.
import ServiceCard from './ServiceCard';

// Komponen yang menampilkan daftar layanan perusahaan.
export default function ServicesSection() {
  // Menyimpan data layanan beserta ikon dan penjelasannya.
  const dataLayanan = [
    { id: 1, title: 'Web Development', description: 'Pengembangan web responsif dan cepat.', icon: '💻' },
    { id: 2, title: 'Mobile Apps', description: 'Aplikasi Android dan iOS berkualitas.', icon: '📱' },
    { id: 3, title: 'UI/UX Design', description: 'Desain antarmuka modern dan intuitif.', icon: '🎨' },
  ];

  return (
    // Membungkus seluruh bagian layanan dalam satu section.
    <section style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Layanan Kami</h2>
      {/* Mengatur kartu layanan agar tampil berjajar dengan jarak yang konsisten. */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}>
        {/* Mengulang data layanan menjadi satu komponen kartu untuk setiap item. */}
        {dataLayanan.map((item) => (
          <ServiceCard 
            key={item.id} 
            title={item.title} 
            description={item.description} 
            icon={item.icon} 
          />
        ))}
      </div>
    </section>
  );
}