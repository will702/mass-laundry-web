/**
 * Sumber konten tunggal untuk situs Mass Laundry.
 * Edit file ini untuk update WhatsApp, alamat, jam buka, layanan, dan harga.
 */

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString("id-ID")}`;
}

export const site = {
  brand: "MASS Laundry",
  tagline: "Cuci rapi, wangi, siap pakai — di Sekip Jaya, Palembang.",
  headline: "Laundry andalan kawasan Sekip",
  description:
    "Jasa laundry kiloan dan satuan di Sekip Jaya, Palembang. Cuci setrika packing, express, dan laundry satuan — pesan via WhatsApp atau datang ke outlet.",

  /** Format internasional tanpa + */
  whatsapp: "6281995115759",
  phoneDisplay: "0819-9511-5759",
  whatsappMessage:
    "Halo MASS Laundry! Saya ingin tanya layanan / pesan laundry.",

  mapsUrl: "https://share.google/jmKrbIfP5eqfaBwGj",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Jl.%20Mayor%20Salim%20Batubara%20No.76G%2C%20Sekip%20Jaya%2C%20Kemuning%2C%20Palembang&z=16&output=embed",

  address:
    "Jl. Mayor Salim Batubara No.76G, Sekip Jaya, Kec. Kemuning, Kota Palembang, Sumatera Selatan 30129",
  hours: "Buka setiap hari · tutup pukul 18.30 WIB",

  instagram: {
    handle: "@masslaundrysekip",
    url: "https://www.instagram.com/masslaundrysekip/",
    posts: [
      {
        title: "Brosur harga & promo",
        url: "https://www.instagram.com/p/CuWU3K-p0mJ/",
      },
      {
        title: "Pricelist MASS Laundry",
        url: "https://www.instagram.com/p/CuWTeKnpQZf/",
      },
    ],
  },

  services: [
    {
      id: "komplit",
      name: "Cuci, Setrika & Packing",
      description: "Paket kiloan lengkap — dari Rp7.000/kg, selesai 1–3 hari.",
    },
    {
      id: "express",
      name: "Express 5 Jam",
      description: "Butuh cepat? Express Rp15.000/kg, selesai dalam 5 jam.",
    },
    {
      id: "kering",
      name: "Cuci Kering Lipat",
      description: "Promo Rp5.000/kg — selesai 5 jam, minimum 3 kg.",
    },
    {
      id: "setrika",
      name: "Hanya Setrika",
      description: "Setrika saja dari Rp5.000/kg sesuai estimasi waktu.",
    },
    {
      id: "satuan",
      name: "Laundry Satuan",
      description:
        "Bedcover, jas, seragam, sepatu, tas, dan item spesial lainnya.",
    },
  ],

  pricingNote:
    "Harga dapat berubah. Konfirmasi terbaru via WhatsApp atau lihat brosur di Instagram.",

  kiloan: [
    {
      name: "Cuci, setrika, dan packing",
      price: 7000,
      duration: "3 hari",
      minimum: "2 kg",
      promo: false,
    },
    {
      name: "Cuci, setrika, dan packing",
      price: 8000,
      duration: "2 hari",
      minimum: "2 kg",
      promo: false,
    },
    {
      name: "Cuci, setrika, dan packing",
      price: 9000,
      duration: "1 hari",
      minimum: "2 kg",
      promo: false,
    },
    {
      name: "Cuci kering lipat",
      price: 5000,
      duration: "5 jam",
      minimum: "3 kg",
      promo: true,
    },
    {
      name: "Hanya setrika",
      price: 5000,
      duration: "3 hari",
      minimum: "3 kg",
      promo: false,
    },
    {
      name: "Hanya setrika",
      price: 6000,
      duration: "2 hari",
      minimum: "3 kg",
      promo: false,
    },
    {
      name: "Express",
      price: 15000,
      duration: "5 jam",
      minimum: "—",
      promo: false,
    },
  ],

  satuan: [
    { name: "Bedcover biasa", price: 30000 },
    { name: "Bedcover besar", price: 40000 },
    { name: "Sprei single", price: 15000 },
    { name: "Sprei tempel", price: 20000 },
    { name: "Selimut tipis", price: 20000 },
    { name: "Selimut tebal", price: 25000 },
    { name: "Boneka besar", price: 25000 },
    { name: "Baju kemeja", price: 20000 },
    { name: "Baju batik", price: 20000 },
    { name: "Atasan jas", price: 25000 },
    { name: "Setelan jas", price: 30000 },
    { name: "Dress dewasa", price: 40000 },
    { name: "Dress anak", price: 30000 },
    { name: "Seragam PNS", price: 30000 },
    { name: "Seragam TNI", price: 30000 },
    { name: "Seragam Persit", price: 35000 },
    { name: "Sajadah", price: 15000 },
    { name: "Tas ransel biasa", price: 30000 },
    { name: "Tas besar", price: 40000 },
    { name: "Sepatu biasa", price: 30000 },
    { name: "Sepatu bermerek", price: 45000 },
    { name: "Sepatu putih", price: 35000 },
  ],

  orderSteps: [
    {
      step: 1,
      title: "Hubungi WhatsApp",
      description: "Kirim pesan — sebutkan layanan dan estimasi berat/item.",
    },
    {
      step: 2,
      title: "Antar ke outlet",
      description:
        "Datang ke Jl. Mayor Salim Batubara No.76G, Sekip Jaya, Palembang.",
    },
    {
      step: 3,
      title: "Ambil cucian bersih",
      description:
        "Kami proses sesuai paket; ambil sesuai estimasi waktu yang dipilih.",
    },
  ],
} as const;

export type SiteContent = typeof site;

export function whatsappHref(
  phone = site.whatsapp,
  message = site.whatsappMessage,
) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${text}`;
}
