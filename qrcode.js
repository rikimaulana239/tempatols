function buatQR() {

    let text = document.getElementById("text").value;

    if (text === "") {
        alert("Masukkan teks atau link!");
        return;
    }

    let url = "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=" + encodeURIComponent(text);

    document.getElementById("hasil").innerHTML =
    `<img src="${url}" alt="QR Code">`;

    let download = document.getElementById("download");
    download.href = url;
    download.style.display = "inline-block";
}