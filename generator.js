function generatePassword() {

    let panjang = parseInt(document.getElementById("panjang").value);

    let karakter =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

    let password = "";

    for (let i = 0; i < panjang; i++) {

        let random =
        Math.floor(Math.random() * karakter.length);

        password += karakter.charAt(random);

    }

    document.getElementById("hasil").innerHTML = password;

}

function copyPassword() {

    let password =
    document.getElementById("hasil").innerHTML;

    navigator.clipboard.writeText(password);

    alert("✅ Password berhasil disalin!");

}