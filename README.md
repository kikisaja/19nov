# 🎨 Paint Area Calculator (Penghitung Kebutuhan Cat Dinding)

Aplikasi kalkulator perhitungan luas permukaan dinding dan estimasi kebutuhan kaleng cat (*Paint Area Calculator*) berbasis JavaScript murni untuk membantu memperkirakan jumlah material cat yang diperlukan saat merenovasi ruangan.

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **Geometric Area & Deduction Calculation:**
   Menghitung luas permukaan kotor dinding ruangan serta mengurangi luas area bukaan (pintu/jendela) secara proporsional.
2. **Material Yield Estimation (`Math.ceil`):**
   Membagi total luas permukaan cat dengan daya sebar standar cat per liter serta membulatkan jumlah kaleng ke atas menggunakan `Math.ceil`.
3. **Real-time Event Listeners:**
   Memperbarui hasil perhitungan secara instan saat nilai parameter masukan pada form diubah oleh pengguna.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Form input dimensi dinding, pintu, lapisan, & kotak hasil kalkulasi
├── style.css        # Desain Neobrutalism biru-pop, grid hasil, & bayangan keras
└── script.js        # Logika perhitungan luas bersih, estimasi liter, & pembulatan kaleng
