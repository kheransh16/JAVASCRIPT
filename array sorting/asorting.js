function Ascending() {
    let arr = document.getElementById("numbers").value.split(",");
    arr = arr.map(Number);

    arr.sort(function (a, b) { return a - b; });
    document.getElementById("output").innerHTML = "Ascending numbers :- " + arr.join(", ");
}

function Descending() {
    let arr = document.getElementById("numbers").value.split(",");
    arr = arr.map(Number);

    arr.sort(function (a, b) { return b - a; });

    document.getElementById("output").innerHTML = "Descending numbers:- " + arr.join(", ");
}