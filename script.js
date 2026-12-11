var form = document.getElementById("formDaftar");
var notif = document.getElementById("notifikasi");

// Menampilkan atau menghapus pesan error pada satu kolom
function setError(id, pesan) {
  var kolom = document.getElementById(id);
  var field = kolom.closest(".field");
  document.getElementById("err-" + id).textContent = pesan;
  field.classList.toggle("invalid", pesan !== "");
  return pesan === "";
}

// Validasi seluruh isian
function validasi() {
  var nama = document.getElementById("nama").value.trim();
  var nim = document.getElementById("nim").value.trim();
  var email = document.getElementById("email").value.trim();
  var prodi = document.getElementById("prodi").value;
  var alasan = document.getElementById("alasan").value.trim();
  var polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var ok = true;
  ok = setError("nama", nama === "" ? "Nama lengkap wajib diisi." : "") && ok;
  ok = setError("nim", nim === "" ? "NIM wajib diisi." : (!/^\d+$/.test(nim) ? "NIM hanya boleh berisi angka." : "")) && ok;
  ok = setError("email", email === "" ? "Email wajib diisi." : (!polaEmail.test(email) ? "Format email tidak sesuai." : "")) && ok;
  ok = setError("prodi", prodi === "" ? "Program studi wajib dipilih." : "") && ok;
  ok = setError("alasan", alasan === "" ? "Alasan bergabung wajib diisi." : "") && ok;
  return ok;
}

// Saat tombol Daftar ditekan
form.addEventListener("submit", function (e) {
  e.preventDefault();
  notif.hidden = true;

  if (!validasi()) return;

  var data = {
    nama: document.getElementById("nama").value.trim(),
    nim: document.getElementById("nim").value.trim(),
    email: document.getElementById("email").value.trim(),
    prodi: document.getElementById("prodi").value,
    alasan: document.getElementById("alasan").value.trim(),
    waktu: new Date().toLocaleString("id-ID")
  };

  // Simpan ke localStorage agar data terkumpul
  var daftar = JSON.parse(localStorage.getItem("pendaftar") || "[]");
  daftar.push(data);
  localStorage.setItem("pendaftar", JSON.stringify(daftar));

  notif.textContent = "Pendaftaran berhasil! Terima kasih, " + data.nama + ". Kami akan menghubungi kamu lewat email.";
  notif.hidden = false;
  notif.scrollIntoView({ behavior: "smooth", block: "center" });
  form.reset();
});

// Hapus pesan error saat pengguna mulai memperbaiki isian
form.addEventListener("input", function (e) {
  var id = e.target.id;
  if (id) setError(id, "");
});