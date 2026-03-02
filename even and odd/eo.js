
const numm = []
function eo() {
    let num = document.getElementById("num").value;

    numm.push(num);
    document.getElementById("result").innerHTML = " all numbers: " + numm


    let even = numm.filter(x => x % 2 == 0);
    document.getElementById("result1").innerHTML = "Even number: " + even

    let odd = numm.filter(x => x % 2 !== 0)
    document.getElementById("result2").innerHTML = "Odd Numbers: " + odd;

}