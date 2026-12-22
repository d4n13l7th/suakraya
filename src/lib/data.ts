/**
 * Satu-satunya pintu akses data untuk seluruh halaman.
 *
 * Tahap 1: membaca file JSON di src/data/.
 * Tahap 2: ganti isi fungsi-fungsi di bawah dengan panggilan ke backend
 * (Cloudflare D1 atau Google Sheets). Halaman tidak perlu diubah.
 */
import gampongJson from '../data/gampong.json';
import pengumumanJson from '../data/pengumuman.json';
import layananJson from '../data/layanan.json';
import bansosJson from '../data/bansos.json';
import apbgJson from '../data/apbg.json';
import umkmJson from '../data/umkm.json';
import perangkatJson from '../data/perangkat.json';

export type MenuItem = { label: string; href: string; siap: boolean };
export type JamLayanan = { hari: string; jam: string };
export type Gampong = {
  nama: string;
  kecamatan: string;
  kabupaten: string;
  alamatKantor: string;
  whatsapp: string;
  emailAdmin: string;
  jamLayanan: JamLayanan[];
  diperbarui: string;
  menu: MenuItem[];
};
export type Pengumuman = { id: string; judul: string; isi: string; tanggal: string; kategori: string };
export type Layanan = { id: string; nama: string; syarat: string[]; estimasi: string };
export type Bansos = {
  program: { id: string; nama: string; periode: string }[];
  penerima: { programId: string; nama: string; nikTersamar: string; status: string }[];
};
export type Apbg = {
  tahun: number;
  pendapatan: { anggaran: number; realisasi: number };
  belanja: { bidang: string; anggaran: number; realisasi: number }[];
  dokumen: { nama: string; url: string }[];
};
export type Umkm = { id: string; nama: string; harga: number; satuan: string; penjual: string; whatsapp: string };
export type Perangkat = { nama: string; jabatan: string };

export const getGampong = (): Gampong => gampongJson;

export const getPengumuman = (batas?: number): Pengumuman[] => {
  const urut = [...pengumumanJson].sort((a, b) => b.tanggal.localeCompare(a.tanggal));
  return batas ? urut.slice(0, batas) : urut;
};

export const getLayanan = (): Layanan[] => layananJson;
export const getBansos = (): Bansos => bansosJson;
export const getApbg = (): Apbg[] => apbgJson;
export const getUmkm = (): Umkm[] => umkmJson;
export const getPerangkat = (): Perangkat[] => perangkatJson;

/** Tampilkan NIK hanya sebagian. Jangan pernah menampilkan NIK penuh di situs. */
export const samarkanNik = (nik: string): string =>
  nik.length < 6 ? '***' : `${nik.slice(0, 3)}${'*'.repeat(nik.length - 5)}${nik.slice(-2)}`;

export const formatTanggal = (iso: string): string =>
  new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));

export const formatRupiah = (angka: number): string =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(angka);

export const linkWhatsApp = (nomor: string, pesan = ''): string =>
  `https://wa.me/${nomor}${pesan ? `?text=${encodeURIComponent(pesan)}` : ''}`;
