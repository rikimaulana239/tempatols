function convertCurrency() {

    let jumlah = parseFloat(document.getElementById("jumlah").value);
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let hasil = document.getElementById("hasil");

    // Cek apakah elemen ditemukan
    if (hasil == null) {
        alert("DIV hasil tidak ditemukan!");
        return;
    }

    // Cek input
    if (isNaN(jumlah)) {
        hasil.innerHTML = "Masukkan jumlah terlebih dahulu!";
        return;
    }

    // Kurs sederhana
    const rate = {
        IDR: 1,
        USD: 16200,
        EUR: 18800,
        JPY: 110
    };

    // Konversi
    let hasilKonversi = jumlah * rate[from] / rate[to];

    // Tampilkan hasil
    hasil.innerHTML =
        jumlah + " " + from +
        " = <b>" +
        hasilKonversi.toFixed(2) +
        " " + to +
        "</b>";
}