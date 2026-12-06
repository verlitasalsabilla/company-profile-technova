// Mengimpor gaya utama aplikasi.
import "./App.css";
// Mengimpor komponen-komponen yang digunakan sebagai bagian halaman.
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServicesSection from "./components/ServicesSection";
import ContactForm from "./components/ContactForm";
import Team from "./components/team";
import Footer from "./components/footer";

// Komponen utama yang menyusun seluruh bagian halaman profil perusahaan.
export default function App() {
  return (
    <>
      {/* Menampilkan menu navigasi di bagian atas halaman. */}
      <Navbar />
      {/* Menampilkan bagian pembuka atau hero. */}
      <Hero />
      {/* Menampilkan daftar layanan perusahaan. */}
      <ServicesSection />
      {/* Menampilkan informasi anggota tim. */}
      <Team />
      {/* Menampilkan formulir untuk menghubungi perusahaan. */}
      <ContactForm />
      {/* Menampilkan bagian bawah halaman. */}
      <Footer />
    </>
  );
}