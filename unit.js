function convertUnit() {

    let nilai = parseFloat(document.getElementById("nilai").value);

    let from = document.getElementById("from").value;

    let to = document.getElementById("to").value;

    let hasil = 0;

    if (isNaN(nilai)) {
        alert("Masukkan angka terlebih dahulu!");
        return;
    }

    // Panjang
    if (from == "m" && to == "km") {
        hasil = nilai / 1000;
    }

    else if (from == "km" && to == "m") {
        hasil = nilai * 1000;
    }

    else if (from == "m" && to == "cm") {
        hasil = nilai * 100;
    }

    else if (from == "cm" && to == "m") {
        hasil = nilai / 100;
    }

    // Berat
    else if (from == "kg" && to == "g") {
        hasil = nilai * 1000;
    }

    else if (from == "g" && to == "kg") {
        hasil = nilai / 1000;
    }

    // Suhu
    else if (from == "c" && to == "f") {
        hasil = (nilai * 9 / 5) + 32;
    }

    else if (from == "f" && to == "c") {
        hasil = (nilai - 32) * 5 / 9;
    }

    // Sama
    else if (from == to) {
        hasil = nilai;
    }

    else {
        document.getElementById("hasil").innerHTML =
        "Konversi tidak didukung!";
        return;
    }

    document.getElementById("hasil").innerHTML =
    nilai + " " + from.toUpperCase() +
    " = " +
    hasil.toFixed(2) + " " +
    to.toUpperCase();

}