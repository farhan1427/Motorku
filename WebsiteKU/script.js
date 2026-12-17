// PROSES: tampilan dan perhitungan Certainty Factor
const $ = s => document.querySelector(s);
const persen = x => (x * 100).toFixed(1).replace(".", ",") + "%";
const angka = x => x.toFixed(3).replace(".", ",");
const KUNCI = "motorku-riwayat";

$("#daftar").innerHTML = Object.entries(GEJALA).map(([k, n]) =>
  `<label class="gejala"><span><b>${k}</b> ${n}</span><select data-k="${k}">${KEYAKINAN.map(([t, v]) => `<option value="${v}">${t}</option>`).join("")}</select></label>`).join("");

$("#basis").innerHTML = KERUSAKAN.map(r => `<tr><td>${r.nama}</td><td>${Object.entries(r.aturan).map(([g, p]) => `${g} (${String(p).replace(".", ",")})`).join(", ")}</td></tr>`).join("");
$("#kode").innerHTML = Object.entries(GEJALA).map(([k, n]) => `<li><b>${k}</b> ${n}</li>`).join("");
$("#faq").innerHTML = FAQ.map(([t, j]) => `<details><summary>${t}</summary><p>${j}</p></details>`).join("");

function hitung(user) {
  return KERUSAKAN.map(r => {
    let cf = 0; const langkah = [];
    for (const [g, pakar] of Object.entries(r.aturan)) {
      const nilai = pakar * user[g];                    // CF = CF pakar x CF pengguna
      if (nilai > 0) { cf = cf + nilai * (1 - cf); langkah.push({ g, pakar, u: user[g], nilai, cf }); }  // gabungan
    }
    return { ...r, cf, langkah };
  }).filter(r => r.cf > 0).sort((a, b) => b.cf - a.cf);
}

function kartu(r, i) {
  return `<article class="kartu ${i === 0 ? "utama" : ""}">
    ${i === 0 ? '<span class="label">Kemungkinan terbesar</span>' : ""}
    <h3>${r.nama} <small class="tingkat ${r.tingkat}">${r.tingkat}</small></h3>
    <div class="persen">${persen(r.cf)}</div>
    <div class="batang"><div class="isi" style="width:${r.cf * 100}%"></div></div>
    <h4>Kemungkinan penyebab</h4><ul>${r.penyebab.map(x => `<li>${x}</li>`).join("")}</ul>
    <h4>Saran perbaikan</h4><ul>${r.saran.map(x => `<li>${x}</li>`).join("")}</ul>
    <details><summary>Lihat perhitungan</summary><table><tr><th>Gejala</th><th>Pakar</th><th>Pengguna</th><th>CF gejala</th><th>CF gabungan</th></tr>
    ${r.langkah.map(l => `<tr><td>${l.g}</td><td>${angka(l.pakar)}</td><td>${angka(l.u)}</td><td>${angka(l.nilai)}</td><td>${angka(l.cf)}</td></tr>`).join("")}</table></details>
  </article>`;
}

function bacaRiwayat() { try { return JSON.parse(localStorage.getItem(KUNCI)) || []; } catch (e) { return []; } }
function simpanRiwayat(r) {
  const daftar = bacaRiwayat(); daftar.unshift({ waktu: new Date().toLocaleString("id-ID"), nama: r.nama, cf: r.cf });
  try { localStorage.setItem(KUNCI, JSON.stringify(daftar.slice(0, 10))); } catch (e) {}
}
function tampilRiwayat() {
  const d = bacaRiwayat();
  $("#riwayat").innerHTML = d.length ? d.map(x => `<li>${x.waktu}: <b>${x.nama}</b> (${persen(x.cf)})</li>`).join("") : "<li>Belum ada riwayat.</li>";
}

$("#proses").onclick = () => {
  const user = {};
  document.querySelectorAll("#daftar select").forEach(s => user[s.dataset.k] = parseFloat(s.value));
  const hasil = hitung(user);
  $("#hasil").hidden = false;
  $("#keluaran").innerHTML = hasil.length ? hasil.map(kartu).join("") : '<p class="kartu">Belum ada gejala yang dipilih.</p>';
  if (hasil.length) { simpanRiwayat(hasil[0]); tampilRiwayat(); }
  $("#hasil").scrollIntoView({ behavior: "smooth" });
};
$("#ulang").onclick = () => { document.querySelectorAll("#daftar select").forEach(s => s.value = "0"); $("#hasil").hidden = true; $("#diagnosis").scrollIntoView({ behavior: "smooth" }); };
$("#cetak").onclick = () => window.print();
$("#hapus").onclick = () => { try { localStorage.removeItem(KUNCI); } catch (e) {} tampilRiwayat(); };
tampilRiwayat();
