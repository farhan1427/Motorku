// BASIS PENGETAHUAN: ubah gejala, kerusakan, dan nilai pakar di sini
const GEJALA = {
  G1:"Mesin susah dihidupkan", G2:"Tarikan tersendat", G3:"Bensin boros", G4:"Mesin brebet",
  G5:"Asap knalpot hitam", G6:"Lampu redup", G7:"Suara klakson lemah", G8:"Starter elektrik lemah",
  G9:"Suara kasar saat digas", G10:"Tarikan terasa berat", G11:"Getaran berlebih",
  G12:"Rem kurang pakem", G13:"Tuas atau pedal rem terasa dalam", G14:"Bunyi decit saat mengerem",
  G15:"Mesin cepat panas", G16:"Asap knalpot putih"
};
// aturan: nilai CF pakar tiap gejala (contoh, sebaiknya dikonsultasikan ke montir)
const KERUSAKAN = [
  { nama:"Busi bermasalah", tingkat:"Ringan",
    penyebab:["Elektroda busi aus atau kotor","Jarak elektroda tidak sesuai"],
    saran:["Bersihkan atau ganti busi","Cek jarak elektroda sesuai buku manual"],
    aturan:{G1:0.6, G2:0.5, G3:0.4, G4:0.7} },
  { nama:"Karburator atau injektor kotor", tingkat:"Sedang",
    penyebab:["Bensin berkualitas rendah","Filter udara jarang diganti"],
    saran:["Bersihkan karburator atau injektor","Ganti filter udara dan gunakan bensin yang sesuai"],
    aturan:{G2:0.6, G3:0.5, G4:0.6, G5:0.7} },
  { nama:"Aki lemah", tingkat:"Ringan",
    penyebab:["Aki sudah lama dipakai","Sistem pengisian (kiprok) kurang baik"],
    saran:["Cek tegangan aki, isi ulang atau ganti","Periksa kiprok dan spul jika sering tekor"],
    aturan:{G1:0.6, G6:0.8, G7:0.7, G8:0.8} },
  { nama:"CVT atau rantai bermasalah", tingkat:"Sedang",
    penyebab:["Roller atau kampas ganda aus","Rantai kendor atau kering"],
    saran:["Periksa roller dan kampas ganda","Setel dan lumasi rantai"],
    aturan:{G2:0.3, G9:0.7, G10:0.6, G11:0.5} },
  { nama:"Sistem rem bermasalah", tingkat:"Berat",
    penyebab:["Kampas rem tipis","Minyak rem kurang atau ada udara di selang"],
    saran:["Segera ganti kampas rem","Isi atau kuras minyak rem di bengkel"],
    aturan:{G11:0.3, G12:0.8, G13:0.6, G14:0.7} },
  { nama:"Mesin overheat", tingkat:"Berat",
    penyebab:["Oli mesin kurang atau sudah lama","Radiator atau cairan pendingin bermasalah"],
    saran:["Matikan mesin, tunggu dingin, cek level oli","Ganti oli dan periksa pendinginan"],
    aturan:{G9:0.4, G10:0.3, G15:0.8, G16:0.5} }
];
const KEYAKINAN = [["Tidak",0],["Sedikit yakin",0.4],["Cukup yakin",0.6],["Yakin",0.8],["Sangat yakin",1]];
const FAQ = [
  ["Apa itu Certainty Factor?","Metode yang menyatakan tingkat kepercayaan pakar pada suatu aturan, lalu menggabungkannya dengan keyakinan pengguna."],
  ["Apakah hasilnya pasti benar?","Tidak. Hasilnya perkiraan awal, jadi tetap periksakan ke montir, terutama untuk rem dan mesin overheat."],
  ["Dari mana nilai pakarnya?","Nilai pada program ini hanya contoh. Untuk tugas sebaiknya diganti dengan hasil wawancara montir."]
];
