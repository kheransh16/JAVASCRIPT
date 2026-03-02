
function convertusd() {
    let inr = document.getElementById("amt").value;
    let rate = 0.011;

    let usd = inr * rate;

    document.getElementById("res1").innerText = "USD :- " + usd.toFixed(2);
}

function converteuro() {

    let inr = document.getElementById("amt").value;
    let rate = 0.0091;

    let euro = inr * rate;

    document.getElementById("res2").innerText = "EURO :- " + euro.toFixed(2);
}


