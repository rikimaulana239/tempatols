function cariTool() {

    let input = document.getElementById("search").value.toLowerCase();

    let tools = document.querySelectorAll(".tool");

    tools.forEach(function(tool) {

        let teks = tool.innerText.toLowerCase();

        if (teks.includes(input)) {
            tool.style.display = "block";
        } else {
            tool.style.display = "none";
        }

    });

}