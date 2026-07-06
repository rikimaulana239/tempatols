function buatPassword() {

    let panjang = parseInt(document.getElementById("panjang").value);

    if (isNaN(panjang) || panjang < 4) {
        alert("Panjang password minimal 4 karakter!");
        return;
    }

    let karakter = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}";

    let password = "";

    for (let i = 0; i < panjang; i++) {
        password += karakter.charAt(
            Math.floor(Math.random() * karakter.length)
        );
    }

    document.getElementById("hasil").innerHTML = password;

}