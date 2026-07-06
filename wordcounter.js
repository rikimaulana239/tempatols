function hitungKata() {

    let teks = document.getElementById("teks").value.trim();

    let jumlahKarakter = teks.length;

    let jumlahKata = teks === ""
        ? 0
        : teks.split(/\s+/).length;

    document.getElementById("hasil").innerHTML =
    "📄 Kata : " + jumlahKata +
    "<br>🔤 Karakter : " + jumlahKarakter;

}