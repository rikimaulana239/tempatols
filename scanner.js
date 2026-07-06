function onScanSuccess(decodedText, decodedResult) {

    document.getElementById("hasil").innerHTML =
    "<b>Hasil:</b><br>" + decodedText;

    html5QrcodeScanner.clear();
}

let html5QrcodeScanner = new Html5QrcodeScanner(
    "reader",
    {
        fps: 10,
        qrbox: 250
    },
    false
);

html5QrcodeScanner.render(onScanSuccess);