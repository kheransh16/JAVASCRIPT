
function doubleArray() {
    let input = document.getElementById("numbers").value;

    let arr = input.split(",").map(Number);

    let doubled = arr.map(function (num) { return num * 2; });

    document.getElementById("output").innerHTML = doubled;
}
