// Mengaktifkan mode ketat React untuk mendeteksi praktik render yang tidak aman.
import { StrictMode } from 'react'
// Menyediakan fungsi untuk merender aplikasi React ke DOM.
import { createRoot } from 'react-dom/client'
// Mengimpor gaya global aplikasi.
import './index.css'
// Mengimpor komponen utama aplikasi.
import App from './App.jsx'

// Menentukan elemen HTML dengan ID root sebagai tempat aplikasi ditampilkan.
createRoot(document.getElementById('root')).render(
  // StrictMode membungkus aplikasi agar pemeriksaan tambahan berjalan saat pengembangan.
  <StrictMode>
    <App />
  </StrictMode>,
)
