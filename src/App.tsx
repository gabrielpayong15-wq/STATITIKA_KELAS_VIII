import React, { useState, useEffect } from "react";
import {
  Shield,
  Sword,
  Gamepad2,
  Send,
  AlertCircle,
  CheckCircle2,
  User,
  Users,
  ChevronRight,
  BookOpen,
  AlertTriangle,
  TrendingUp,
  Info,
  PlusCircle,
  Trash2,
  Lock,
  TableProperties,
  Edit3,
  ListOrdered,
} from "lucide-react";

// --- KONFIGURASI GOOGLE APPS SCRIPT ---
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbz6Rgu-jKMlSwhnR6Tjl5jBIjsXxwKUAr0yY8ZYuH1Zcer4UjnXctAyklWThZp1cuER/exec";

// --- DATABASE SOAL KELAS VIII (LENGKAP: LATIHAN 6.1, 6.2, REFLEKSI & UJI KOMPETENSI) ---
const MISSIONS_DATA = {
  "8_6.1": {
    title: "Latihan 6.1",
    subtitle: "Rata-rata (Mean)",
    levels: [
      {
        lvl: 1,
        title: "Rata-rata Data Tunggal (Soal 1)",
        desc: "1. Tentukan rata-rata dari data berikut ini. Hitunglah secara manual di bukumu, lalu masukkan hasil rekapitulasi perhitunganmu ke dalam kotak di bawah setiap soal!",
        media: null,
        questions: [
          {
            id: "8_61_1a",
            type: "manual_mean_worksheet",
            text: "a. 6, 7, 7, 8, 9, 9, 10",
          },
          {
            id: "8_61_1b",
            type: "manual_mean_worksheet",
            text: "b. 7, 9, 8, 5, 6, 7, 9, 6, 9, 7, 8, 5, 8",
          },
          {
            id: "8_61_1c",
            type: "manual_mean_worksheet",
            text: "c. 76, 80, 56, 69, 80, 84, 67, 85, 74, 93",
          },
          {
            id: "8_61_1d",
            type: "manual_mean_worksheet",
            text: "d. 3,4; 5,8; 7,8; 9,3; 5,8; 8,1; 6,9; 4,6",
          },
        ],
      },
      {
        lvl: 2,
        title: "Rata-rata Tabel & Frekuensi (Soal 2, 3, 10)",
        desc: "Gunakan Lembar Kerja Tabel Distribusi Frekuensi untuk menyusun dan menghitung data pada soal-soal berikut.",
        media: [
          {
            type: "table-grid",
            title: "Soal 2 - Tabel Data A",
            headers: ["Data", "Frekuensi"],
            rows: [
              ["4", "3"],
              ["5", "6"],
              ["6", "4"],
              ["7", "5"],
              ["8", "2"],
              ["9", "1"],
            ],
          },
          {
            type: "table-grid",
            title: "Soal 2 - Tabel Data B",
            headers: ["Data", "Frekuensi"],
            rows: [
              ["55", "3"],
              ["60", "6"],
              ["65", "9"],
              ["70", "12"],
              ["75", "16"],
              ["80", "12"],
              ["85", "10"],
              ["90", "8"],
              ["95", "5"],
              ["100", "1"],
            ],
          },
        ],
        questions: [
          {
            id: "8_61_2a",
            type: "manual_table_worksheet",
            text: "2a. Tentukan rata-rata dari Tabel Data A di atas!",
          },
          {
            id: "8_61_2b",
            type: "manual_table_worksheet",
            text: "2b. Tentukan rata-rata dari Tabel Data B di atas!",
          },
          {
            id: "8_61_3",
            type: "manual_table_worksheet",
            text: "3. Terdapat 35 siswa kelas 8 yang mengikuti Ulangan Harian Matematika dengan data sebagai berikut: siswa yang memperoleh nilai 5 ada 5 orang, nilai 6 ada 8 orang, nilai 7 ada 10 orang, nilai 8 ada 7 orang, nilai 9 ada 4 orang, dan nilai 10 ada 1 orang. Tentukan rata-rata nilai ulangan harian matematika tersebut!",
          },
          {
            id: "8_61_10",
            type: "manual_table_worksheet",
            text: "10. Sepuluh orang pegawai memiliki penghasilan per bulan. Lima orang berpenghasilan Rp2.000.000, tiga orang berpenghasilan Rp1.500.000, satu orang berpenghasilan Rp2.500.000, dan satu orang berpenghasilan Rp3.000.000. Tentukan rata-rata penghasilan kesepuluh pegawai tersebut.",
          },
        ],
      },
      {
        lvl: 3,
        title: "Penerapan Rata-rata (Soal 4, 5, 6, 7)",
        desc: "Selesaikan soal-soal cerita penalaran rata-rata gabungan dan nilai yang hilang di bawah ini. Tuliskan langkah penyelesaianmu dengan jelas!",
        media: null,
        questions: [
          {
            id: "8_61_4",
            type: "textarea",
            text: "4. Hitunglah rata-rata dari data nilai rapor siswa berikut: 85, 90, 80, 75, 95, 85, 90, 85, 80, 85.",
            placeholder: "Tuliskan perhitungan dan jawabanmu...",
          },
          {
            id: "8_61_5",
            type: "textarea",
            text: "5. Rata-rata nilai matematika dari 15 siswa adalah 6,6. Jika nilai Dinda digabungkan, rata-rata menjadi 6,7. Tentukan nilai ulangan Dinda.",
            placeholder: "Tuliskan perhitungan dan jawabanmu...",
          },
          {
            id: "8_61_6",
            type: "textarea",
            text: "6. Rata-rata tinggi badan 10 pemain voli adalah 170 cm. Setelah 1 orang keluar, rata-ratanya menjadi 171 cm. Tentukan tinggi badan pemain yang keluar tersebut.",
            placeholder: "Tuliskan perhitungan dan jawabanmu...",
          },
          {
            id: "8_61_7",
            type: "textarea",
            text: "7. Rata-rata dari empat bilangan adalah 40. Jika bilangan pertama adalah 30, bilangan kedua adalah 40, dan bilangan ketiga adalah 50, tentukan bilangan keempat.",
            placeholder: "Tuliskan perhitungan dan jawabanmu...",
          },
        ],
      },
      {
        lvl: 4,
        title: "Analisis Diagram Rata-rata (Soal 8 & 9)",
        desc: "Perhatikan diagram batang di bawah ini, lalu jawablah pertanyaan analisisnya.",
        media: [
          {
            type: "bar",
            title: "Soal 8: Banyak Roti Terjual dalam Sepekan",
            yLabel: "Banyak Roti",
            xLabel: "Hari",
            minY: 0,
            maxY: 160,
            tickSegments: 8,
            data: [
              { label: "Senin", value: 85, color: "bg-orange-500" },
              { label: "Selasa", value: 64, color: "bg-orange-500" },
              { label: "Rabu", value: 89, color: "bg-orange-500" },
              { label: "Kamis", value: 74, color: "bg-orange-500" },
              { label: "Jumat", value: 80, color: "bg-orange-500" },
              { label: "Sabtu", value: 134, color: "bg-orange-500" },
              { label: "Minggu", value: 160, color: "bg-orange-500" },
            ],
          },
          {
            type: "bar",
            title: "Soal 9: Penjualan Motor Dealer Amanah",
            yLabel: "Banyak Motor",
            xLabel: "Hari",
            minY: 0,
            maxY: 16,
            tickSegments: 8,
            data: [
              { label: "Senin", value: 12, color: "bg-cyan-500" },
              { label: "Selasa", value: 14, color: "bg-cyan-500" },
              { label: "Rabu", value: 10, color: "bg-cyan-500" },
              { label: "Kamis", value: 8, color: "bg-cyan-500" },
              { label: "Jumat", value: 16, color: "bg-cyan-500" },
            ],
          },
        ],
        questions: [
          {
            id: "8_61_8a",
            type: "textarea",
            text: "8a. Coba temukan hari apa yang sangat mempengaruhi nilai rata-rata dari data Roti tersebut? Jelaskan alasan kalian.",
            placeholder: "Jawab...",
          },
          {
            id: "8_61_8b",
            type: "textarea",
            text: "8b. Menurut kalian, pada hari apa yang dapat menggambarkan nilai rata-rata data Roti tersebut? Jelaskan alasan kalian.",
            placeholder: "Jawab...",
          },
          {
            id: "8_61_8c",
            type: "textarea",
            text: "8c. Jika hari Minggu libur, apa yang terjadi terhadap nilai rata-rata penjualan Roti? Jelaskan jawabanmu?",
            placeholder: "Jawab...",
          },
          {
            id: "8_61_9a",
            type: "textarea",
            text: "9a. Tentukan minimal penjualan motor pada hari Sabtu agar rata-rata penjualan dalam seminggu (6 hari buka) adalah 12 motor.",
            placeholder: "Tuliskan perhitunganmu...",
          },
          {
            id: "8_61_9b",
            type: "textarea",
            text: "9b. Tentukan motor yang terjual pada hari Sabtu agar rata-rata penjualan motor dalam seminggu (6 hari buka) adalah 13 motor.",
            placeholder: "Tuliskan perhitunganmu...",
          },
        ],
      },
    ],
  },
  "Refleksi_8_6.1": {
    title: "Refleksi 6.1",
    subtitle: "Evaluasi Diri (Mean)",
    levels: [
      {
        lvl: 1,
        title: "Pertanyaan Refleksi",
        desc: "Jawablah dengan jujur sesuai pemahamanmu mengenai perhitungan Rata-rata (Mean).",
        media: null,
        questions: [
          {
            id: "ref8_61_1",
            type: "radio",
            text: "1. Apakah saya sudah bisa menghitung nilai rata-rata dari sekumpulan data tunggal secara mandiri?",
            options: ["Sudah Bisa", "Masih Bingung", "Belum Bisa"],
          },
          {
            id: "ref8_61_2",
            type: "radio",
            text: "2. Apakah saya sudah bisa membuat dan menghitung nilai rata-rata dari tabel distribusi frekuensi?",
            options: ["Sudah Bisa", "Masih Bingung", "Belum Bisa"],
          },
          {
            id: "ref8_61_catatan",
            type: "textarea",
            text: "Catatan Kesulitan (Opsional):",
            placeholder: "Tuliskan bagian mana yang masih sulit dihitung...",
          },
        ],
      },
    ],
  },
  "8_6.2": {
    title: "Latihan 6.2",
    subtitle: "Kuartil & Simpangan",
    levels: [
      {
        lvl: 1,
        title: "Analisis Data Tunggal (Soal 1)",
        desc: "1. Tentukan kuartil bawah (Q1), kuartil atas (Q3), jangkauan, dan simpangan antar kuartil dari data berikut. Pastikan untuk mengurutkan data terlebih dahulu di buku catatanmu!",
        media: null,
        questions: [
          {
            id: "8_62_1a_sort",
            type: "textarea",
            text: "a. 3, 6, 4, 4, 8, 7, 8, 9, 4, 5, 6, 6",
            placeholder: "Tulis urutan datanya di sini (contoh: 3, 4, 4, ...)",
          },
          {
            id: "8_62_1a_ws",
            type: "manual_quartile_worksheet",
            text: "Masukkan nilai kuartil yang kamu peroleh dari data (a):",
          },
          {
            id: "8_62_1b_sort",
            type: "textarea",
            text: "b. 50, 60, 85, 70, 65, 50, 80, 85, 90, 65, 65, 75, 80, 65",
            placeholder: "Tulis urutan datanya di sini...",
          },
          {
            id: "8_62_1b_ws",
            type: "manual_quartile_worksheet",
            text: "Masukkan nilai kuartil yang kamu peroleh dari data (b):",
          },
        ],
      },
      {
        lvl: 2,
        title: "Analisis Data Tabel (Soal 2)",
        desc: "2. Ukuran sepatu siswa kelas 8 ditunjukkan dengan tabel berikut. Hitunglah letak kuartil secara manual dari tabel distribusi ini.",
        media: [
          {
            type: "table-grid",
            title: "Tabel Ukuran Sepatu Siswa",
            headers: ["Ukuran", "Frekuensi"],
            rows: [
              ["35", "1"],
              ["36", "2"],
              ["37", "4"],
              ["38", "6"],
              ["39", "7"],
              ["40", "5"],
              ["41", "3"],
              ["42", "2"],
            ],
          },
        ],
        questions: [
          {
            id: "8_62_2_ws",
            type: "manual_quartile_worksheet",
            text: "Tentukan Kuartil Bawah, Kuartil Atas, Jangkauan Antarkuartil, dan Simpangan Kuartil:",
          },
        ],
      },
      {
        lvl: 3,
        title: "Tekanan Darah Pasien (Soal 3)",
        desc: "3. Tekanan darah seorang pasien di rumah sakit dicatat seperti berikut. Urutkan datanya dan carilah ukuran penyebarannya.",
        media: null,
        questions: [
          {
            id: "8_62_3_sort",
            type: "textarea",
            text: "175, 150, 176, 135, 174, 170, 185, 165, 165, 124, 182, 165, 124, 120, 126, 180",
            placeholder:
              "Tulis data yang sudah diurutkan dari terkecil hingga terbesar...",
          },
          {
            id: "8_62_3_ws",
            type: "manual_quartile_worksheet",
            text: "Tentukanlah kuartil, jangkauan antarkuartil, dan simpangan kuartil:",
          },
        ],
      },
      {
        lvl: 4,
        title: "Analisis Data Berat Badan (Soal 4)",
        desc: "4. Di bawah ini adalah data catatan berat badan seorang anak selama 2 tahun yang dicatat oleh Ibunya. Berdasarkan data tersebut, urutkan datanya, dan tentukan ukuran penyebarannya.",
        media: [
          {
            type: "text-box",
            title: "Data Catatan Berat Badan Anak",
            text: "2,9      5,6      8,2      9,2\n3,1      5,9      8,5      9,2\n3,5      6,6      8,6      9,4\n4,0      7,1      8,6      9,4\n4,8      7,5      8,8      9,8\n5,1      7,8      8,9      9,9",
          },
        ],
        questions: [
          {
            id: "8_62_4_sort",
            type: "textarea",
            text: "Tuliskan data berat badan tersebut secara berurutan dari yang terkecil:",
            placeholder: "Tulis urutan datanya di sini...",
          },
          {
            id: "8_62_4_ws",
            type: "manual_quartile_worksheet",
            text: "Tentukanlah nilai Kuartil, Jangkauan Antarkuartil, dan Simpangan Kuartil dari data tersebut:",
          },
        ],
      },
    ],
  },
  "Refleksi_8_6.2": {
    title: "Refleksi 6.2",
    subtitle: "Evaluasi Diri (Kuartil)",
    levels: [
      {
        lvl: 1,
        title: "Pertanyaan Refleksi",
        desc: "Jawablah dengan jujur sesuai pemahamanmu mengenai Jangkauan dan Kuartil.",
        media: null,
        questions: [
          {
            id: "ref8_62_1",
            type: "radio",
            text: "1. Apakah saya sudah bisa menentukan nilai kuartil (Q1, Q2, Q3) dari sebuah data yang diacak?",
            options: ["Sudah Bisa", "Masih Bingung", "Belum Bisa"],
          },
          {
            id: "ref8_62_2",
            type: "radio",
            text: "2. Apakah saya memahami perbedaan antara Jangkauan, Jangkauan Antarkuartil, dan Simpangan Kuartil?",
            options: ["Sudah Paham", "Masih Sering Terbalik", "Belum Paham"],
          },
          {
            id: "ref8_62_catatan",
            type: "textarea",
            text: "Catatan Kesulitan (Opsional):",
            placeholder:
              "Bagian yang paling sulit saat mengurutkan atau mencari kuartil adalah...",
          },
        ],
      },
    ],
  },
  Uji_Kompetensi_8: {
    title: "Uji Kompetensi",
    subtitle: "Tes Akhir Bab 6 (Boss Fight)",
    levels: [
      {
        lvl: 1,
        title: "Pemusatan Data Berkelompok (Soal 1-3)",
        desc: "Selesaikan soal-soal penalaran rata-rata berikut ini dengan teliti.",
        media: null,
        questions: [
          {
            id: "uk8_1",
            type: "textarea",
            text: "1. Nilai rata-rata dari 24 siswa kelas 8A adalah 78, nilai rata-rata dari 20 siswa kelas 8B adalah 82, dan nilai rata-rata dari 22 siswa kelas 8C adalah 75. Tentukan nilai rata-rata dari semua siswa kelas 8 tersebut!",
            placeholder: "Tuliskan perhitunganmu...",
          },
          {
            id: "uk8_2",
            type: "textarea",
            text: "2. Diketahui data: 7, 8, 4, 9, 5, 6, a, 7, 10, b.\na. Jika rata-ratanya 6,9 tentukan a + b.\nb. Jika modusnya 7, tentukan nilai a + b.\nc. Tentukan Q1, Q2, dan Q3.",
            placeholder: "Tuliskan perhitunganmu...",
          },
          {
            id: "uk8_3",
            type: "textarea",
            text: "3. Nilai rata-rata Ulangan Harian Matematika dari 24 siswa kelas 8A adalah 76. Jika ada seorang siswa yang mendapat nilai 87 tidak dimasukkan dalam perhitungan rata-rata, tentukan nilai rata-rata yang baru dari siswa kelas 8A!",
            placeholder: "Tuliskan perhitunganmu...",
          },
        ],
      },
      {
        lvl: 2,
        title: "Analisis Pencilan Data (Soal 4-5)",
        desc: "Analisislah data berikut untuk menemukan pencilan dan memahami karakteristik pemusatan datanya.",
        media: null,
        questions: [
          {
            id: "uk8_4",
            type: "textarea",
            text: "4. Berikut adalah data nilai ulangan matematika 10 orang anak: 62, 74, 95, 60, 56, 70, 72, 65, 60, 58.\na. Tentukan nilai yang dapat mempengaruhi nilai rata-rata secara ekstrem (pencilan). Berikan alasanmu!\nb. Ukuran pemusatan manakah (Mean atau Median) yang lebih baik untuk menyatakan nilai rata-rata ulangan siswa tersebut? Mengapa?",
            placeholder: "Tuliskan jawaban dan alasanmu...",
          },
          {
            id: "uk8_5",
            type: "textarea",
            text: "5. Perhatikan dua kumpulan data (Data A dan Data B). Jelaskan mengapa median dari Data A bisa sama dengan median Data B, padahal data mereka berbeda? Dan jelaskan mengapa modus dari Data A dan B bisa berbeda?",
            placeholder: "Tuliskan alasan analitismu...",
          },
        ],
      },
      {
        lvl: 3,
        title: "Analisis Diagram Penjualan (Soal 6)",
        desc: "6. Penjualan Motor di salah satu dealer ditunjukkan dengan diagram garis berikut. Tentukan Rata-rata, Median, Modus, serta Kuartil pertama (Q1) dan Kuartil ketiga (Q3).",
        media: [
          {
            type: "line",
            title: "Penjualan Motor Bulanan",
            yLabel: "Penjualan Motor",
            xLabel: "Bulan",
            minY: 0,
            maxY: 30,
            data: [
              { x: "Jan", y: 15 },
              { x: "Feb", y: 12 },
              { x: "Mar", y: 20 },
              { x: "Apr", y: 18 },
              { x: "Mei", y: 15 },
              { x: "Jun", y: 22 },
              { x: "Jul", y: 25 },
              { x: "Agu", y: 20 },
              { x: "Sep", y: 15 },
              { x: "Okt", y: 10 },
              { x: "Nov", y: 12 },
              { x: "Des", y: 20 },
            ],
          },
        ],
        questions: [
          {
            id: "uk8_6a",
            type: "textarea",
            text: "a. Tentukan Rata-rata penjualannya.",
            placeholder: "Jawab...",
          },
          {
            id: "uk8_6b",
            type: "textarea",
            text: "b. Tentukan Median penjualannya.",
            placeholder: "Jawab...",
          },
          {
            id: "uk8_6c",
            type: "textarea",
            text: "c. Tentukan Modus penjualannya.",
            placeholder: "Jawab...",
          },
          {
            id: "uk8_6d",
            type: "textarea",
            text: "d. Tentukan Kuartil pertama (Q1) dan Kuartil ketiga (Q3).",
            placeholder: "Jawab...",
          },
        ],
      },
      {
        lvl: 4,
        title: "Penalaran Tingkat Tinggi (Soal 7-8)",
        desc: "Selesaikan tantangan penalaran aljabar pada rata-rata dan analisis luas lahan berikut.",
        media: [
          {
            type: "line",
            title: "Luas Lahan Hektar (Tahun 2020)",
            yLabel: "Ribu Hektar",
            xLabel: "Bulan",
            minY: 0,
            maxY: 2000,
            data: [
              { x: "Jan", y: 653 },
              { x: "Feb", y: 403 },
              { x: "Mar", y: 850 },
              { x: "Apr", y: 1200 },
              { x: "Mei", y: 1500 },
              { x: "Jun", y: 1800 },
              { x: "Jul", y: 1650 },
              { x: "Agu", y: 1400 },
              { x: "Sep", y: 1100 },
              { x: "Okt", y: 900 },
              { x: "Nov", y: 550 },
              { x: "Des", y: 350 },
            ],
          },
        ],
        questions: [
          {
            id: "uk8_7",
            type: "textarea",
            text: "7. Nilai rata-rata ujian 24 siswa adalah 78. Jika nilai ujian 12 siswa pertama masing-masing ditambah dengan deret 2, 4, 6, 8,... sedangkan nilai ujian 12 siswa berikutnya masing-masing dikurangi 10. Tentukan nilai rata-rata ujian semua siswa tersebut yang baru!",
            placeholder: "Tuliskan proses perhitungan aljabarnya...",
          },
          {
            id: "uk8_8",
            type: "textarea",
            text: "8. Berdasarkan diagram garis luas lahan di atas, analisislah tren peningkatannya. Pada bulan apa luas lahan mengalami lonjakan drastis, dan kapan titik terendahnya?",
            placeholder: "Jawab...",
          },
        ],
      },
    ],
  },
};

// Syarat buka Uji Kompetensi adalah semua Latihan (6.1, 6.2) dan Refleksi terselesaikan (Total 4 Modul)
const TOTAL_REQUIREMENTS = Object.keys(MISSIONS_DATA).filter(
  (k) => k !== "Uji_Kompetensi_8"
).length;

// --- LEMBAR KERJA MANUAL: RATA-RATA DATA TUNGGAL ---
const ManualMeanWorksheet = ({ answers, questionId, onChange }) => {
  const data = answers[questionId] || { n: "", sum: "", mean: "" };

  const handleChange = (field, value) => {
    onChange(questionId, { ...data, [field]: value });
  };

  const hasData = data.n !== "" || data.sum !== "" || data.mean !== "";

  return (
    <div className="w-full mt-4">
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 sm:p-5 shadow-inner">
        <h4 className="text-cyan-400 font-bold text-center mb-4 sm:mb-6 text-sm uppercase tracking-wider flex items-center justify-center gap-2">
          <Edit3 size={16} /> Rekapitulasi Hitungan Mandiri
        </h4>

        {/* Kolom Input */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-400 text-center font-bold">
              Banyak Data (n)
            </label>
            <input
              type="text"
              value={data.n}
              onChange={(e) => handleChange("n", e.target.value)}
              placeholder="Misal: 7"
              className="w-full bg-gray-800 border border-gray-600 rounded-lg p-2 sm:p-3 text-white text-center focus:border-cyan-500 outline-none"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-400 text-center font-bold">
              Jumlah Total (Σx)
            </label>
            <input
              type="text"
              value={data.sum}
              onChange={(e) => handleChange("sum", e.target.value)}
              placeholder="Misal: 56"
              className="w-full bg-gray-800 border border-gray-600 rounded-lg p-2 sm:p-3 text-white text-center focus:border-cyan-500 outline-none"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs text-cyan-200 text-center font-bold">
              Rata-rata (x̄)
            </label>
            <input
              type="text"
              value={data.mean}
              onChange={(e) => handleChange("mean", e.target.value)}
              placeholder="Misal: 8"
              className="w-full bg-cyan-900/30 border border-cyan-500 rounded-lg p-2 sm:p-3 text-cyan-300 font-black text-center focus:border-cyan-400 outline-none shadow-[0_0_10px_rgba(6,182,212,0.15)]"
            />
          </div>
        </div>

        {/* Cetakan Hasil Pekerjaan & Prosedur Dinamis */}
        {hasData && (
          <div className="mt-6 bg-cyan-950/40 border border-cyan-700/50 rounded-lg p-4 sm:p-5 animate-fade-in shadow-inner student-chart">
            <h5 className="text-cyan-300 font-bold text-xs sm:text-sm mb-3 flex items-center justify-center gap-2 uppercase tracking-wide">
              <BookOpen size={14} /> Prosedur Perhitungan
            </h5>
            <div className="flex flex-col items-center justify-center bg-gray-950/50 rounded-lg p-3 sm:p-4 border border-gray-700">
              <div className="text-gray-400 mb-3 text-[10px] sm:text-xs font-medium tracking-wide">
                Rata-rata (x̄) ={" "}
                <span className="text-yellow-400">Jumlah Data (Σx)</span>{" "}
                <span className="mx-1">/</span>{" "}
                <span className="text-emerald-400">Banyak Data (n)</span>
              </div>
              <div className="flex items-center text-lg sm:text-xl font-mono mt-1">
                <span className="text-cyan-400 mr-2 sm:mr-3">x̄ =</span>
                <div className="flex flex-col items-center">
                  <span className="text-yellow-400 border-b-[2px] border-gray-500 px-3 sm:px-4 pb-1 min-w-[2.5rem] sm:min-w-[3rem] text-center">
                    {data.sum || "?"}
                  </span>
                  <span className="text-emerald-400 px-3 sm:px-4 pt-1 min-w-[2.5rem] sm:min-w-[3rem] text-center">
                    {data.n || "?"}
                  </span>
                </div>
                <span className="text-cyan-400 mx-2 sm:mx-3">=</span>
                <span className="text-white font-black drop-shadow-md">
                  {data.mean || "?"}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- LEMBAR KERJA MANUAL: TABEL DISTRIBUSI FREKUENSI ---
const ManualTableWorksheet = ({ answers, questionId, onChange }) => {
  const defaultData = {
    rows: [{ x: "", f: "", fx: "" }],
    totalF: "",
    totalFX: "",
    mean: "",
  };
  const data = answers[questionId] || defaultData;

  const updateRow = (index, field, val) => {
    const newRows = [...data.rows];
    newRows[index][field] = val;
    onChange(questionId, { ...data, rows: newRows });
  };

  const addRow = (e) => {
    e.preventDefault();
    onChange(questionId, {
      ...data,
      rows: [...data.rows, { x: "", f: "", fx: "" }],
    });
  };

  const removeRow = (index) => {
    const newRows = [...data.rows];
    newRows.splice(index, 1);
    onChange(questionId, { ...data, rows: newRows });
  };

  const updateField = (field, val) => {
    onChange(questionId, { ...data, [field]: val });
  };

  const hasSummaryData =
    data.totalF !== "" || data.totalFX !== "" || data.mean !== "";

  return (
    <div className="w-full">
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 overflow-hidden shadow-inner">
        <div className="overflow-x-auto rounded border border-gray-700 mb-4">
          <table className="w-full text-sm text-gray-300">
            <thead className="bg-gray-800 text-emerald-400 border-b border-gray-700">
              <tr>
                <th className="px-4 py-3 font-semibold text-center">
                  Nilai Data (x)
                </th>
                <th className="px-4 py-3 font-semibold text-center">
                  Frekuensi (f)
                </th>
                <th className="px-4 py-3 font-semibold text-center bg-gray-800/80">
                  Perkalian (f × x)
                </th>
                <th className="px-4 py-3 font-semibold text-center w-10">
                  Hapus
                </th>
              </tr>
            </thead>
            <tbody>
              {data.rows.map((item, idx) => (
                <tr
                  key={idx}
                  className="border-b border-gray-800 hover:bg-gray-800/50"
                >
                  <td className="px-2 py-2">
                    <input
                      type="text"
                      value={item.x}
                      onChange={(e) => updateRow(idx, "x", e.target.value)}
                      placeholder="x"
                      className="w-full bg-gray-950 border border-gray-600 p-2 rounded text-center text-white focus:border-emerald-500 outline-none"
                    />
                  </td>
                  <td className="px-2 py-2">
                    <input
                      type="text"
                      value={item.f}
                      onChange={(e) => updateRow(idx, "f", e.target.value)}
                      placeholder="f"
                      className="w-full bg-gray-950 border border-gray-600 p-2 rounded text-center text-yellow-400 focus:border-emerald-500 outline-none"
                    />
                  </td>
                  <td className="px-2 py-2 bg-gray-800/30">
                    <input
                      type="text"
                      value={item.fx}
                      onChange={(e) => updateRow(idx, "fx", e.target.value)}
                      placeholder="f * x"
                      className="w-full bg-gray-950 border border-gray-600 p-2 rounded text-center text-cyan-300 font-mono focus:border-emerald-500 outline-none"
                    />
                  </td>
                  <td className="px-2 py-2 text-center">
                    <button
                      onClick={() => removeRow(idx)}
                      className="text-red-500 hover:text-red-400 p-2 bg-gray-950 rounded border border-gray-700"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-800 font-bold border-t-2 border-gray-600">
              <tr>
                <td className="px-4 py-3">
                  <button
                    onClick={addRow}
                    className="text-xs bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded flex items-center gap-1"
                  >
                    <PlusCircle size={14} /> Baris
                  </button>
                </td>
                <td className="px-2 py-2">
                  <input
                    type="text"
                    value={data.totalF}
                    onChange={(e) => updateField("totalF", e.target.value)}
                    placeholder="Total f (Σf)"
                    className="w-full bg-gray-950 border border-yellow-600 p-2 rounded text-center text-yellow-400 focus:border-yellow-400 outline-none text-xs sm:text-sm"
                  />
                </td>
                <td className="px-2 py-2">
                  <input
                    type="text"
                    value={data.totalFX}
                    onChange={(e) => updateField("totalFX", e.target.value)}
                    placeholder="Total fx (Σfx)"
                    className="w-full bg-gray-950 border border-cyan-600 p-2 rounded text-center text-cyan-400 font-mono focus:border-cyan-400 outline-none text-xs sm:text-sm"
                  />
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="bg-emerald-900/40 border border-emerald-500 p-4 rounded-lg flex items-center justify-between shadow-[0_0_15px_rgba(16,185,129,0.15)] flex-wrap gap-4">
          <div className="text-sm text-gray-300 font-bold">
            Hasil Akhir Rata-rata (x̄):
          </div>
          <input
            type="text"
            value={data.mean}
            onChange={(e) => updateField("mean", e.target.value)}
            placeholder="Ketik hasil rata-rata di sini..."
            className="flex-1 min-w-[150px] max-w-[250px] bg-gray-950 border-2 border-emerald-500 p-3 rounded-lg text-center text-emerald-400 font-black text-lg focus:border-emerald-300 outline-none"
          />
        </div>

        {/* Cetakan Hasil Pekerjaan & Prosedur Dinamis */}
        {hasSummaryData && (
          <div className="mt-6 bg-emerald-950/40 border border-emerald-700/50 rounded-lg p-5 animate-fade-in shadow-inner student-chart">
            <h5 className="text-emerald-300 font-bold text-sm mb-3 flex items-center justify-center gap-2 uppercase tracking-wide">
              <BookOpen size={16} /> Prosedur Perhitungan
            </h5>
            <div className="flex flex-col items-center justify-center bg-gray-950/50 rounded-lg p-4 border border-gray-700">
              <div className="text-gray-400 mb-3 text-xs sm:text-sm font-medium tracking-wide">
                Rata-rata (x̄) ={" "}
                <span className="text-cyan-400">Jumlah (f × x)</span>{" "}
                <span className="mx-1">/</span>{" "}
                <span className="text-yellow-400">Jumlah Frekuensi (Σf)</span>
              </div>
              <div className="flex items-center text-xl sm:text-2xl font-mono mt-2">
                <span className="text-emerald-400 mr-3 sm:mr-4">x̄ =</span>
                <div className="flex flex-col items-center">
                  <span className="text-cyan-400 border-b-[3px] border-gray-500 px-4 pb-1 min-w-[3rem] text-center">
                    {data.totalFX || "?"}
                  </span>
                  <span className="text-yellow-400 px-4 pt-1 min-w-[3rem] text-center">
                    {data.totalF || "?"}
                  </span>
                </div>
                <span className="text-emerald-400 mx-3 sm:mx-4">=</span>
                <span className="text-white font-black drop-shadow-md">
                  {data.mean || "?"}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- ALAT BARU (LATIHAN 6.2): LEMBAR KERJA KUARTIL ---
const ManualQuartileWorksheet = ({ answers, questionId, onChange }) => {
  const data = answers[questionId] || {
    min: "",
    max: "",
    q1: "",
    q2: "",
    q3: "",
    range: "",
    iqr: "",
    qd: "",
  };

  const handleChange = (field, value) => {
    onChange(questionId, { ...data, [field]: value });
  };

  const hasRangeData = data.max !== "" || data.min !== "";
  const hasQuartileData = data.q3 !== "" || data.q1 !== "";

  return (
    <div className="w-full mt-4">
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 sm:p-5 shadow-inner">
        <h4 className="text-pink-400 font-bold text-center mb-4 sm:mb-6 text-sm uppercase tracking-wider flex items-center justify-center gap-2">
          <ListOrdered size={16} /> Analisis Penyebaran Data
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6 border-b border-gray-800 pb-6">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-gray-400 text-center font-bold">
              Min
            </label>
            <input
              type="text"
              value={data.min}
              onChange={(e) => handleChange("min", e.target.value)}
              placeholder="..."
              className="w-full bg-gray-800 border border-gray-600 rounded p-2 text-white text-center focus:border-pink-500 outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-gray-400 text-center font-bold">
              Kuartil Bawah (Q1)
            </label>
            <input
              type="text"
              value={data.q1}
              onChange={(e) => handleChange("q1", e.target.value)}
              placeholder="..."
              className="w-full bg-gray-800 border border-gray-600 rounded p-2 text-white text-center focus:border-pink-500 outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-gray-400 text-center font-bold">
              Median (Q2)
            </label>
            <input
              type="text"
              value={data.q2}
              onChange={(e) => handleChange("q2", e.target.value)}
              placeholder="..."
              className="w-full bg-gray-800 border border-gray-600 rounded p-2 text-white text-center focus:border-pink-500 outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-gray-400 text-center font-bold">
              Kuartil Atas (Q3)
            </label>
            <input
              type="text"
              value={data.q3}
              onChange={(e) => handleChange("q3", e.target.value)}
              placeholder="..."
              className="w-full bg-gray-800 border border-gray-600 rounded p-2 text-white text-center focus:border-pink-500 outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-gray-400 text-center font-bold">
              Max
            </label>
            <input
              type="text"
              value={data.max}
              onChange={(e) => handleChange("max", e.target.value)}
              placeholder="..."
              className="w-full bg-gray-800 border border-gray-600 rounded p-2 text-white text-center focus:border-pink-500 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs text-orange-300 text-center font-bold">
              Jangkauan (Range)
            </label>
            <input
              type="text"
              value={data.range}
              onChange={(e) => handleChange("range", e.target.value)}
              placeholder="Max - Min"
              className="w-full bg-orange-900/30 border border-orange-500 rounded-lg p-2 text-orange-300 font-bold text-center focus:border-orange-400 outline-none"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs text-purple-300 text-center font-bold">
              Jangkauan Antarkuartil
            </label>
            <input
              type="text"
              value={data.iqr}
              onChange={(e) => handleChange("iqr", e.target.value)}
              placeholder="Q3 - Q1"
              className="w-full bg-purple-900/30 border border-purple-500 rounded-lg p-2 text-purple-300 font-bold text-center focus:border-purple-400 outline-none"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs text-pink-300 text-center font-bold">
              Simpangan Kuartil
            </label>
            <input
              type="text"
              value={data.qd}
              onChange={(e) => handleChange("qd", e.target.value)}
              placeholder="1/2 × (Q3 - Q1)"
              className="w-full bg-pink-900/30 border border-pink-500 rounded-lg p-2 text-pink-300 font-bold text-center focus:border-pink-400 outline-none"
            />
          </div>
        </div>

        {/* Prosedur Hitungan Kuartil (Terekam di Screenshot) */}
        {(hasRangeData || hasQuartileData) && (
          <div className="mt-6 bg-gray-950/80 border border-gray-700 rounded-lg p-4 animate-fade-in student-chart">
            <h5 className="text-gray-300 font-bold text-xs sm:text-sm mb-4 text-center tracking-wide border-b border-gray-800 pb-2">
              PROSEDUR PERHITUNGAN
            </h5>
            <div className="flex flex-col gap-3 font-mono text-sm sm:text-base px-2">
              <div className="flex items-center gap-2">
                <span className="text-gray-400 w-32 shrink-0">Jangkauan</span>
                <span className="text-gray-500">=</span>
                <span className="text-white">
                  {data.max || "Max"} - {data.min || "Min"}
                </span>
                <span className="text-orange-400 ml-auto font-bold">
                  = {data.range || "?"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-400 w-32 shrink-0">
                  Jangkauan Antarkuartil
                </span>
                <span className="text-gray-500">=</span>
                <span className="text-white">
                  {data.q3 || "Q3"} - {data.q1 || "Q1"}
                </span>
                <span className="text-purple-400 ml-auto font-bold">
                  = {data.iqr || "?"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-400 w-32 shrink-0">
                  Simpangan Kuartil
                </span>
                <span className="text-gray-500">=</span>
                <span className="text-white">½ × ({data.iqr || "Q3-Q1"})</span>
                <span className="text-pink-400 ml-auto font-bold">
                  = {data.qd || "?"}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- VISUALISASI GAMBAR BUKU & TABEL ---
const MediaVisualizer = ({ media }) => {
  if (!media) return null;
  const mediaArray = Array.isArray(media) ? media : [media];

  return (
    <div className="flex flex-col gap-6 mb-8">
      {mediaArray.map((m, idx) => {
        if (m.type === "text-box") {
          return (
            <div
              key={idx}
              className="bg-gray-900 p-6 rounded-xl border border-gray-700 relative shadow-lg"
            >
              <h3 className="font-bold text-center mb-4 text-cyan-300 text-sm sm:text-base">
                {m.title}
              </h3>
              <div className="text-gray-200 text-sm md:text-base leading-relaxed whitespace-pre-wrap bg-gray-800 p-4 rounded-lg border border-gray-600 font-mono overflow-x-auto">
                {m.text}
              </div>
            </div>
          );
        }
        if (m.type === "table-grid") {
          return (
            <div
              key={idx}
              className="bg-gray-900 p-6 rounded-xl border border-gray-700 relative shadow-lg"
            >
              <h3 className="font-bold text-center mb-4 text-emerald-300 text-sm sm:text-base">
                {m.title}
              </h3>
              <div className="overflow-x-auto rounded-lg border border-gray-700">
                <table className="w-full text-sm text-gray-300 border-collapse">
                  <thead>
                    <tr className="bg-gray-800 text-emerald-400">
                      {m.headers.map((h, i) => (
                        <th
                          key={i}
                          className="border-b border-gray-700 px-4 py-3 font-semibold"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {m.rows.map((row, i) => (
                      <tr
                        key={i}
                        className="hover:bg-gray-800/50 transition-colors border-b border-gray-800"
                      >
                        {row.map((cell, j) => (
                          <td key={j} className="px-4 py-3 text-center">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        }
        if (m.type === "bar") {
          const maxVal = m.maxY || Math.max(...m.data.map((d) => d.value));
          const minVal = m.minY || 0;
          const range = maxVal - minVal;
          const tickSegments = m.tickSegments || 5;
          return (
            <div
              key={idx}
              className="bg-gray-900 p-6 rounded-xl border border-gray-700 relative shadow-lg"
            >
              <h3 className="font-bold text-center mb-8 text-cyan-300 text-sm sm:text-base px-4">
                {m.title}
              </h3>
              <div className="flex">
                <div className="flex flex-col items-center justify-center mr-2 w-6">
                  <span className="text-[10px] text-gray-400 -rotate-90 whitespace-nowrap mb-6 uppercase tracking-wider font-semibold">
                    {m.yLabel}
                  </span>
                </div>
                <div className="flex-1 relative h-56 border-l-2 border-b-2 border-gray-400 ml-2 pb-0 pl-2">
                  {[...Array(tickSegments + 1)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-full flex items-center z-0"
                      style={{ bottom: `${(i / tickSegments) * 100}%` }}
                    >
                      <span className="absolute -left-8 text-[10px] text-gray-400 w-6 text-right translate-y-1/2">
                        {Math.round(minVal + (range / tickSegments) * i)}
                      </span>
                      <div className="w-full border-t border-gray-700 border-dashed"></div>
                    </div>
                  ))}
                  <div className="absolute inset-0 flex items-end justify-around px-2 z-10">
                    {m.data.map((item, i) => (
                      <div
                        key={i}
                        className="flex flex-col items-center group h-full justify-end flex-1 relative"
                      >
                        <div
                          className={`w-3/4 max-w-[40px] ${item.color} rounded-t-sm relative flex justify-center hover:brightness-110 transition-all border border-white/10`}
                          style={{
                            height: `${Math.max(
                              0,
                              ((item.value - minVal) / range) * 100
                            )}%`,
                          }}
                        >
                          <span className="absolute -top-6 text-[10px] text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 px-1.5 py-0.5 rounded z-20 shadow-md">
                            {item.value}
                          </span>
                        </div>
                        <span className="absolute -bottom-8 text-[9px] sm:text-[10px] text-gray-300 text-center w-full pt-1 leading-tight break-words px-1 h-8 flex justify-center items-start">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="text-center mt-12 text-[10px] text-gray-400 uppercase tracking-wider font-semibold">
                {m.xLabel}
              </div>
            </div>
          );
        }
        if (m.type === "line") {
          const range = m.maxY - m.minY;
          return (
            <div
              key={idx}
              className="bg-gray-900 p-6 rounded-xl border border-gray-700 relative shadow-lg"
            >
              <h3 className="font-bold text-center mb-8 text-cyan-300 text-sm sm:text-base px-4">
                {m.title}
              </h3>
              <div className="flex">
                <div className="flex flex-col items-center justify-center w-6 mr-2">
                  <span className="text-[10px] text-gray-400 -rotate-90 whitespace-nowrap mb-6 uppercase tracking-wider font-semibold">
                    {m.yLabel}
                  </span>
                </div>
                <div className="relative flex-1 h-56 border-b-2 border-l-2 border-gray-400 ml-1 pb-0">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-full flex items-center z-0"
                      style={{ top: `${(i / 5) * 100}%` }}
                    >
                      <span className="absolute -left-8 text-[10px] text-gray-400 w-6 text-right -translate-y-1/2">
                        {Math.round(m.maxY - (range / 5) * i)}
                      </span>
                      <div className="w-full border-t border-gray-700 border-dashed opacity-50"></div>
                    </div>
                  ))}
                  <svg
                    className="w-full h-full absolute top-0 left-0 overflow-visible"
                    preserveAspectRatio="none"
                  >
                    {m.data.map((point, i) => {
                      if (i === 0) return null;
                      return (
                        <line
                          key={`l-${i}`}
                          x1={`${((i - 1) / (m.data.length - 1)) * 100}%`}
                          y1={`${
                            100 - ((m.data[i - 1].y - m.minY) / range) * 100
                          }%`}
                          x2={`${(i / (m.data.length - 1)) * 100}%`}
                          y2={`${100 - ((point.y - m.minY) / range) * 100}%`}
                          stroke="#3b82f6"
                          strokeWidth="2"
                          className="opacity-80"
                        />
                      );
                    })}
                    {m.data.map((point, i) => (
                      <g key={`p-${i}`} className="group cursor-crosshair">
                        <circle
                          cx={`${(i / (m.data.length - 1)) * 100}%`}
                          cy={`${100 - ((point.y - m.minY) / range) * 100}%`}
                          r="4"
                          fill="#93c5fd"
                          stroke="#1f2937"
                          strokeWidth="2"
                        />
                        <text
                          x={`${(i / (m.data.length - 1)) * 100}%`}
                          y={`${
                            100 - ((point.y - m.minY) / range) * 100 - 12
                          }%`}
                          fill="#bfdbfe"
                          fontSize="10"
                          fontWeight="bold"
                          textAnchor="middle"
                          className="opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900"
                        >
                          {point.y}
                        </text>
                      </g>
                    ))}
                  </svg>
                  <div className="absolute bottom-0 w-full flex justify-between px-0">
                    {m.data.map((point, i) => (
                      <div
                        key={i}
                        className="absolute flex flex-col items-center w-0"
                        style={{ left: `${(i / (m.data.length - 1)) * 100}%` }}
                      >
                        <span className="absolute top-3 text-[9px] text-gray-400 whitespace-nowrap">
                          {point.x}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="text-center mt-12 text-[10px] text-gray-400 uppercase tracking-wider font-semibold">
                {m.xLabel}
              </div>
            </div>
          );
        }
        return null;
      })}
    </div>
  );
};

// --- MAIN APP ---
export default function App() {
  const [gameState, setGameState] = useState("login");
  const [playerData, setPlayerData] = useState({
    name: "",
    class: "",
    mission: "",
  });
  const [currentLevel, setCurrentLevel] = useState(1);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState("");

  const [classData, setClassData] = useState(null);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [fetchWarning, setFetchWarning] = useState("");

  const [completedModules, setCompletedModules] = useState(() => {
    try {
      const saved = localStorage.getItem("statistika_8_completed");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    const fetchStudentData = async () => {
      if (!GOOGLE_SCRIPT_URL) return;
      setIsLoadingData(true);
      setFetchWarning("");
      try {
        const response = await fetch(`${GOOGLE_SCRIPT_URL}?action=getStudents`);
        const data = await response.json();
        if (data && data.status === "success") {
          setClassData(Object.keys(data.data).length === 0 ? null : data.data);
        }
      } catch (err) {
        setFetchWarning(`Database terputus. Ketik nama manual.`);
        setClassData(null);
      } finally {
        setIsLoadingData(false);
      }
    };
    fetchStudentData();
  }, []);

  const handleStart = () => {
    if (!playerData.name || !playerData.class || !playerData.mission) {
      setError("Akses ditolak. Lengkapi form Pilihan Modul, Kelas, dan Nama!");
      return;
    }
    setError("");
    setCurrentLevel(1);
    setAnswers({});
    setGameState("playing");
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmitMission = async () => {
    setGameState("capturing");

    let capturedImages = [];
    try {
      let html2canvas = window.html2canvas;
      if (!html2canvas) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src =
            "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
          script.onload = () => resolve();
          script.onerror = () =>
            reject(new Error("Gagal memuat library penangkap layar"));
          document.body.appendChild(script);
        });
        html2canvas = window.html2canvas;
      }

      const chartElements = document.querySelectorAll(".student-chart");
      for (let i = 0; i < chartElements.length; i++) {
        const canvas = await html2canvas(chartElements[i], {
          backgroundColor: "#111827",
          scale: 1.0,
        });
        capturedImages.push(canvas.toDataURL("image/jpeg", 0.6));
      }
    } catch (e) {
      console.warn("Gagal menangkap layar grafik:", e);
    }

    setGameState("submitting");

    const qnaList = [];
    const activeMission = MISSIONS_DATA[playerData.mission];

    activeMission.levels.forEach((lvl) => {
      lvl.questions.forEach((q) => {
        let ansText = answers[q.id];
        if (!ansText) {
          ansText = "Belum dijawab / Tidak ada data";
        } else if (ansText.rows !== undefined) {
          ansText =
            `[TABEL MANUAL]\n` +
            ansText.rows
              .map((r) => `x=${r.x} | f=${r.f} | f*x=${r.fx}`)
              .join("\n") +
            `\nTotal f: ${ansText.totalF} | Total f*x: ${ansText.totalFX}\nRata-rata: ${ansText.mean}`;
        } else if (ansText.n !== undefined && ansText.sum !== undefined) {
          ansText = `[REKAP MANUAL] n=${ansText.n}, Total (Σx)=${ansText.sum}, Rata-rata=${ansText.mean}`;
        } else if (ansText.q1 !== undefined) {
          ansText = `[KUARTIL] Min: ${ansText.min}, Max: ${ansText.max}\nQ1: ${ansText.q1}, Q2: ${ansText.q2}, Q3: ${ansText.q3}\nJangkauan: ${ansText.range}\nJangkauan Antarkuartil: ${ansText.iqr}\nSimpangan Kuartil: ${ansText.qd}`;
        } else if (Array.isArray(ansText)) {
          ansText = ansText.join(", ");
        }

        qnaList.push({
          question: q.text,
          answer: ansText,
        });
      });
    });

    const payload = {
      playerData,
      qnaList: qnaList,
      images: capturedImages,
      timestamp: new Date().toISOString(),
    };

    try {
      if (GOOGLE_SCRIPT_URL) {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        });
      } else {
        await new Promise((r) => setTimeout(r, 1500));
      }

      const newCompleted = [
        ...new Set([...completedModules, playerData.mission]),
      ];
      setCompletedModules(newCompleted);
      localStorage.setItem(
        "statistika_8_completed",
        JSON.stringify(newCompleted)
      );

      setGameState("success");
    } catch (err) {
      setError("Koneksi terputus. Gagal mengirim data ke markas.");
      setGameState("playing");
    }
  };

  const CyberButton = ({
    children,
    onClick,
    disabled,
    variant = "primary",
  }) => {
    const baseStyle =
      "font-bold py-3 px-6 rounded-lg uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed";
    const variants = {
      primary:
        "bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_15px_rgba(8,145,178,0.5)] border border-cyan-400",
      secondary:
        "bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-600",
      success:
        "bg-green-600 hover:bg-green-500 text-white shadow-[0_0_15px_rgba(22,163,74,0.5)] border border-green-400",
    };
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`${baseStyle} ${variants[variant]}`}
      >
        {children}
      </button>
    );
  };

  if (gameState === "login") {
    const isBossFightUnlocked = completedModules.length >= TOTAL_REQUIREMENTS;

    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 font-sans relative overflow-hidden text-gray-100">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-cyan-900/30 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-900/30 rounded-full blur-[100px]"></div>

        <div className="bg-gray-900/80 p-8 rounded-2xl border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.15)] w-full max-w-md backdrop-blur-sm z-10 relative">
          <div className="flex justify-center mb-6">
            <Gamepad2
              size={64}
              className="text-cyan-400 drop-shadow-[0_0_15px_rgba(6,182,212,0.8)] animate-pulse"
            />
          </div>
          <h1 className="text-3xl font-black text-center mb-2 uppercase tracking-wider bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Statistika Universe
          </h1>
          <p className="text-center text-gray-400 mb-8 text-sm">
            Modul Interaktif Kelas VIII - Bab 6
          </p>

          {fetchWarning && (
            <div className="bg-yellow-900/50 border border-yellow-600 text-yellow-200 p-3 rounded-lg mb-6 flex items-start gap-3 text-xs leading-relaxed shadow-lg">
              <AlertTriangle size={16} className="mt-0.5 shrink-0" />{" "}
              <div>{fetchWarning}</div>
            </div>
          )}

          {error && (
            <div className="bg-red-900/50 border border-red-500 text-red-200 p-3 rounded-lg mb-6 flex items-center gap-2 text-sm shadow-lg">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <div className="space-y-5">
            <div>
              <label className="flex items-center gap-2 text-gray-300 text-sm font-bold mb-2">
                <BookOpen size={16} className="text-yellow-400" /> Pilih Modul
              </label>
              <select
                className="w-full bg-gray-950 border border-gray-700 rounded-lg p-3 text-white focus:border-yellow-500 outline-none appearance-none transition-colors"
                value={playerData.mission}
                onChange={(e) =>
                  setPlayerData({ ...playerData, mission: e.target.value })
                }
              >
                <option value="" disabled>
                  -- Pilih Modul Belajar --
                </option>
                {Object.keys(MISSIONS_DATA).map((key) => {
                  if (key === "Uji_Kompetensi_8") {
                    return (
                      <option
                        key={key}
                        value={key}
                        disabled={!isBossFightUnlocked}
                        className={
                          isBossFightUnlocked
                            ? "text-yellow-400 font-bold"
                            : "text-gray-600"
                        }
                      >
                        {isBossFightUnlocked ? "🔓 " : "🔒 "}
                        {MISSIONS_DATA[key].title} :{" "}
                        {MISSIONS_DATA[key].subtitle}
                      </option>
                    );
                  }
                  const isLocked = MISSIONS_DATA[key].levels.length === 0;
                  const isDone = completedModules.includes(key);
                  return (
                    <option
                      key={key}
                      value={key}
                      disabled={isLocked}
                      className={isLocked ? "text-gray-600" : "text-white"}
                    >
                      {isLocked ? "🔒 " : isDone ? "✅ " : ""}
                      {MISSIONS_DATA[key].title} : {MISSIONS_DATA[key].subtitle}
                    </option>
                  );
                })}
              </select>
              {!isBossFightUnlocked && (
                <p className="text-xs text-red-400 mt-2 flex items-center gap-1">
                  <Lock size={12} /> Uji Kompetensi terbuka setelah 4 Modul
                  selesai.
                </p>
              )}
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-300 text-sm font-bold mb-2">
                <Users size={16} className="text-purple-400" /> Pilih Kelas
              </label>
              <select
                className="w-full bg-gray-950 border border-gray-700 rounded-lg p-3 text-white focus:border-purple-500 outline-none appearance-none disabled:opacity-50 transition-colors"
                value={playerData.class}
                onChange={(e) =>
                  setPlayerData({
                    ...playerData,
                    class: e.target.value,
                    name: "",
                  })
                }
                disabled={isLoadingData}
              >
                <option value="" disabled>
                  {isLoadingData ? "Sinkronisasi Data..." : "-- Pilih Kelas --"}
                </option>
                {classData
                  ? Object.keys(classData).map((cls) => (
                      <option key={cls} value={cls}>
                        Kelas {cls}
                      </option>
                    ))
                  : ["8A", "8B", "8C", "8D", "8E", "8F"].map((cls) => (
                      <option key={cls} value={cls}>
                        Kelas {cls}
                      </option>
                    ))}
              </select>
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-300 text-sm font-bold mb-2">
                <User size={16} className="text-cyan-400" /> Pilih Nama
              </label>
              {classData ? (
                <select
                  className="w-full bg-gray-950 border border-gray-700 rounded-lg p-3 text-white focus:border-cyan-500 outline-none appearance-none disabled:opacity-50 transition-colors"
                  value={playerData.name}
                  onChange={(e) =>
                    setPlayerData({ ...playerData, name: e.target.value })
                  }
                  disabled={!playerData.class || isLoadingData}
                >
                  <option value="" disabled>
                    {!playerData.class
                      ? "Pilih kelas dulu"
                      : "-- Pilih Nama --"}
                  </option>
                  {playerData.class &&
                    classData[playerData.class]?.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                </select>
              ) : (
                <input
                  type="text"
                  className="w-full bg-gray-950 border border-gray-700 rounded-lg p-3 text-white focus:border-cyan-500 outline-none disabled:opacity-50 transition-colors"
                  placeholder="Ketik namamu..."
                  value={playerData.name}
                  onChange={(e) =>
                    setPlayerData({ ...playerData, name: e.target.value })
                  }
                  disabled={isLoadingData}
                />
              )}
            </div>

            <div className="pt-4">
              <CyberButton
                onClick={handleStart}
                className="w-full"
                disabled={isLoadingData}
              >
                Mulai Kerjakan <ChevronRight size={20} />
              </CyberButton>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === "success") {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-4 font-sans text-gray-100">
        <div className="bg-gray-900 p-8 rounded-2xl border border-green-500/50 text-center max-w-md w-full shadow-[0_0_30px_rgba(34,197,94,0.2)] animate-fade-in">
          <CheckCircle2
            size={80}
            className="text-green-500 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(34,197,94,0.8)]"
          />
          <h2 className="text-3xl font-black mb-2 text-green-400">
            TUGAS SELESAI!
          </h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Laporan{" "}
            <span className="text-yellow-400 font-bold">
              {MISSIONS_DATA[playerData.mission].title}
            </span>{" "}
            atas nama{" "}
            <span className="text-cyan-400 font-bold">{playerData.name}</span>{" "}
            berhasil dikirim dan tersimpan di database Guru.
          </p>
          <CyberButton
            onClick={() => {
              setGameState("login");
              setAnswers({});
              setPlayerData({ ...playerData, mission: "" });
            }}
          >
            Kembali ke Menu Utama
          </CyberButton>
        </div>
      </div>
    );
  }

  const activeMission = MISSIONS_DATA[playerData.mission];
  const activeLevel = activeMission.levels[currentLevel - 1];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans pb-20">
      <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50 p-4 shadow-lg flex justify-between items-center backdrop-blur-md bg-opacity-90">
        <div className="flex items-center gap-3">
          <Shield className="text-cyan-400 hidden sm:block" />
          <div>
            <h1 className="font-bold text-base sm:text-lg leading-tight uppercase tracking-wide bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Statistika Universe
            </h1>
            <p className="text-[10px] sm:text-xs text-yellow-400 font-bold">
              Kelas VIII - {activeMission.title}
            </p>
          </div>
        </div>
        <div className="bg-gray-950 px-3 py-1 rounded-full border border-gray-700 text-xs sm:text-sm font-mono flex items-center gap-2 max-w-[150px] sm:max-w-xs truncate">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0"></span>
          <span className="truncate">{playerData.name}</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto mt-6 p-4">
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
          {activeMission.levels.map((l) => (
            <button
              key={l.lvl}
              onClick={() => setCurrentLevel(l.lvl)}
              className={`min-w-[120px] py-3 px-4 rounded-t-lg font-bold text-sm transition-all border-b-2 flex items-center gap-2 justify-center
                ${
                  currentLevel === l.lvl
                    ? "bg-cyan-900/30 text-cyan-400 border-cyan-400 shadow-[inset_0_-4px_10px_rgba(6,182,212,0.2)]"
                    : "bg-gray-900 text-gray-500 border-gray-800 hover:bg-gray-800"
                }`}
            >
              {currentLevel === l.lvl ? <Sword size={16} /> : null}
              Bagian {l.lvl}
            </button>
          ))}
        </div>

        <div className="bg-gray-900 p-4 sm:p-8 rounded-b-xl border border-gray-800 rounded-tr-xl shadow-2xl min-h-[50vh] animate-fade-in relative">
          <h2 className="text-2xl font-black mb-3 text-cyan-400 uppercase drop-shadow-md">
            {activeLevel.title}
          </h2>

          {activeLevel.desc && (
            <div className="bg-cyan-900/20 border border-cyan-800 p-4 rounded-lg mb-8 flex items-start gap-3">
              <Info className="text-cyan-400 shrink-0 mt-0.5" size={18} />
              <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">
                {activeLevel.desc}
              </p>
            </div>
          )}

          <MediaVisualizer media={activeLevel.media} />

          <div className="space-y-6">
            {activeLevel.questions.map((q) => {
              if (q.type === "manual_mean_worksheet") {
                return (
                  <div
                    key={q.id}
                    className="bg-gray-800/40 p-5 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors mb-6"
                  >
                    {q.text && (
                      <p className="text-gray-200 mb-2 font-medium text-base sm:text-lg leading-relaxed">
                        {q.text}
                      </p>
                    )}
                    <ManualMeanWorksheet
                      answers={answers}
                      questionId={q.id}
                      onChange={handleAnswerChange}
                    />
                  </div>
                );
              } else if (q.type === "manual_table_worksheet") {
                return (
                  <div
                    key={q.id}
                    className="student-chart bg-gray-800/40 p-5 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors mb-6"
                  >
                    {q.text && (
                      <p className="text-gray-200 mb-4 font-medium text-base sm:text-lg leading-relaxed whitespace-pre-line">
                        {q.text}
                      </p>
                    )}
                    <div className="bg-emerald-900/30 border border-emerald-600 p-4 rounded-lg mb-6 flex gap-3">
                      <TableProperties
                        className="text-emerald-400 shrink-0 mt-0.5"
                        size={18}
                      />
                      <p className="text-gray-300 text-sm leading-relaxed">
                        <strong>Lembar Kerja Tabel Manual:</strong> Buatlah
                        tabel distribusimu di sini! Salin Nilai (x) dan
                        Frekuensi (f) dari soal, hitung perkaliannya (f × x),
                        lalu ketik hasilnya secara manual ke tabel ini.
                      </p>
                    </div>
                    <ManualTableWorksheet
                      answers={answers}
                      questionId={q.id}
                      onChange={handleAnswerChange}
                    />
                  </div>
                );
              } else if (q.type === "manual_quartile_worksheet") {
                return (
                  <div
                    key={q.id}
                    className="bg-gray-800/40 p-5 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors mb-6"
                  >
                    {q.text && (
                      <p className="text-gray-200 mb-2 font-medium text-base sm:text-lg leading-relaxed">
                        {q.text}
                      </p>
                    )}
                    <ManualQuartileWorksheet
                      answers={answers}
                      questionId={q.id}
                      onChange={handleAnswerChange}
                    />
                  </div>
                );
              } else if (q.type === "radio") {
                return (
                  <div
                    key={q.id}
                    className="bg-gray-800/40 p-5 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors"
                  >
                    <p className="text-gray-200 mb-4 font-medium text-base sm:text-lg leading-relaxed">
                      {q.text}
                    </p>
                    <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                      {q.options.map((opt) => (
                        <label
                          key={opt}
                          className="cursor-pointer relative group w-full sm:w-auto"
                        >
                          <input
                            type="radio"
                            name={q.id}
                            value={opt}
                            checked={answers[q.id] === opt}
                            onChange={(e) =>
                              handleAnswerChange(q.id, e.target.value)
                            }
                            className="peer sr-only"
                          />
                          <div className="px-5 py-3 bg-gray-900 border-2 border-gray-600 rounded-lg text-gray-400 peer-checked:border-cyan-500 peer-checked:text-cyan-300 peer-checked:bg-cyan-900/20 group-hover:border-gray-500 transition-all font-medium shadow-sm w-full text-center sm:text-left">
                            {opt}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                );
              } else if (q.type === "textarea") {
                return (
                  <div
                    key={q.id}
                    className="bg-gray-800/40 p-5 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors"
                  >
                    <p className="text-gray-200 mb-3 font-medium text-base sm:text-lg leading-relaxed">
                      {q.text}
                    </p>
                    <textarea
                      className="w-full bg-gray-900 border-2 border-gray-600 rounded-lg p-4 text-gray-200 focus:border-purple-500 focus:bg-gray-950 focus:shadow-[0_0_15px_rgba(168,85,247,0.15)] outline-none min-h-[120px] transition-all resize-y"
                      placeholder={q.placeholder}
                      value={answers[q.id] || ""}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                    />
                  </div>
                );
              }
              return null;
            })}
          </div>
        </div>

        <div className="mt-6 flex justify-between items-center bg-gray-900 p-4 rounded-xl border border-gray-800 shadow-lg">
          <div>
            {currentLevel > 1 && (
              <CyberButton
                variant="secondary"
                onClick={() => setCurrentLevel((curr) => curr - 1)}
                disabled={gameState !== "playing"}
              >
                &laquo; Sebelumnya
              </CyberButton>
            )}
          </div>
          <div>
            {currentLevel < activeMission.levels.length ? (
              <CyberButton
                onClick={() => setCurrentLevel((curr) => curr + 1)}
                disabled={gameState !== "playing"}
              >
                Selanjutnya &raquo;
              </CyberButton>
            ) : (
              <CyberButton
                variant="success"
                onClick={handleSubmitMission}
                disabled={gameState !== "playing"}
              >
                {gameState === "capturing" ? (
                  "Memproses Data..."
                ) : gameState === "submitting" ? (
                  "Mengirim..."
                ) : (
                  <>
                    <Send size={18} /> KUMPULKAN TUGAS
                  </>
                )}
              </CyberButton>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
