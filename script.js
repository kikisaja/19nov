// --- AMBIL ELEMEN DOM ---
const inputLength = document.getElementById("input-length");
const inputHeight = document.getElementById("input-height");
const inputDoors = document.getElementById("input-doors");
const inputCoats = document.getElementById("input-coats");
const btnCalculate = document.getElementById("btn-calculate");

const valArea = document.getElementById("val-area");
const valCans = document.getElementById("val-cans");

// --- FUNGSI KALKULASI KEBUTUHAN CAT ---
function calculatePaint() {
    const length = parseFloat(inputLength.value) || 0;
    const height = parseFloat(inputHeight.value) || 0;
    const doors = parseInt(inputDoors.value) || 0;
    const coats = parseInt(inputCoats.value) || 1;

    // Hitung luas kotor dinding (Keliling * Tinggi)
    const grossArea = length * height;

    // Asumsi standar 1 pintu / jendela = 2 meter persegi
    const deduction = doors * 2.0;

    // Luas bersih dinding
    let netArea = grossArea - deduction;
    if (netArea < 0) netArea = 0;

    // Total luas dengan lapisan cat (coats)
    const totalPaintedArea = netArea * coats;

    // Standar umum: 1 liter cat mencakup ~10 meter persegi per lapisan
    const litersNeeded = totalPaintedArea / 10;

    // Standar 1 kaleng cat standar = 2.5 liter
    const cansNeeded = Math.ceil(litersNeeded / 2.5);

    // Tampilkan hasil ke DOM
    valArea.textContent = `${netArea.toFixed(1)} m²`;
    valCans.textContent = `${Math.max(cansNeeded, 1)} Kaleng 🪣`;
}

// --- EVENT LISTENERS ---
btnCalculate.addEventListener("click", calculatePaint);

const inputs = [inputLength, inputHeight, inputDoors, inputCoats];
inputs.forEach((input) => {
    input.addEventListener("input", calculatePaint);
});

// Inisialisasi awal
calculatePaint();
