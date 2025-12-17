/** @type {import('next').NextConfig} */
const nextConfig = {
  // Aktifkan pengecekan type saat build untuk menghindari bug di produksi
  typescript: {
    ignoreBuildErrors: false, 
  },
  // Izinkan optimasi gambar (kecuali jika Anda export ke HTML statis)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com', // Daftarkan domain gambar eksternal di sini
      },
    ],
  },
  // Opsional: Memperkecil ukuran output build
  output: 'standalone', 
}

export default nextConfig