function hitungUmur() {

    let tanggal = document.getElementById("tanggal").value;

    if (tanggal == "") {
        alert("Pilih tanggal lahir!");
        return;
    }

    let lahir = new Date(tanggal);
    let hariIni = new Date();

    let tahun = hariIni.getFullYear() - lahir.getFullYear();
    let bulan = hariIni.getMonth() - lahir.getMonth();
    let hari = hariIni.getDate() - lahir.getDate();

    if (hari < 0) {
        bulan--;
        let bulanLalu = new Date(
            hariIni.getFullYear(),
            hariIni.getMonth(),
            0
        ).getDate();

        hari += bulanLalu;
    }

    if (bulan < 0) {
        tahun--;
        bulan += 12;
    }

    document.getElementById("hasil").innerHTML =
        "🎉 Umur Anda<br><br>" +
        "<b>" + tahun + "</b> Tahun<br>" +
        "<b>" + bulan + "</b> Bulan<br>" +
        "<b>" + hari + "</b> Hari";
}