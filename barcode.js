function buatBarcode() {
    let text = document.getElementById("text").value;

    if (text === "") {
        alert("Masukkan teks!");
        return;
    }

    document.getElementById("hasil").innerHTML =
        `<svg id="barcode"></svg>`;

    JsBarcode("#barcode", text, {
        format: "CODE128",
        lineColor: "#000",
        width: 2,
        height: 100,
        displayValue: true
    });

    document.getElementById("download").style.display = "inline-block";
}

function downloadBarcode() {
    let svg = document.getElementById("barcode");

    let data = new XMLSerializer().serializeToString(svg);

    let blob = new Blob([data], {
        type: "image/svg+xml"
    });

    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "barcode.svg";
    a.click();

    URL.revokeObjectURL(url);
}