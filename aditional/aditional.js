function addition() {
    let a = parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);

    let c = a + b;



    document.getElementById("res").innerHTML = "result - " + c;
}

function subtraction() {
    let a = parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);

    let c = a - b;



    document.getElementById("res").innerHTML = "result - " + c;
}


function multiplication() {
    let a = parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);

    let c = a * b;



    document.getElementById("res").innerHTML = "result - " + c;
}

function division() {
    let a = parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);

    let c = a / b;

    document.getElementById("res").innerHTML = "result - " + c;
}




