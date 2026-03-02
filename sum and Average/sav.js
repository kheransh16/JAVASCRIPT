
let arr = [];

function avg() {
    let x = document.getElementById("num").value;

    arr.push(Number(x));

    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    let average = sum / arr.length;

    document.getElementById("add").innerHTML = "Numbers:- " + arr.join(", ");
    document.getElementById("avg").innerHTML = "Average:- " + average;
}
