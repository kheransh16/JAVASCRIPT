function tempc() {
    let f = document.getElementById("tcf").value;
    let c = (f - 32) * 5 / 9;

    document.getElementById("res2").innerText = "Celsius = " + c.toFixed(2);
    document.getElementById("res1").innerText = "";
}

function tempf() {
    let c = document.getElementById("tcf").value;
    let f = (c * 9 / 5) + 32;

    document.getElementById("res1").innerText = "Fahrenheit = " + f.toFixed(2);
    document.getElementById("res2").innerText = "";
}
