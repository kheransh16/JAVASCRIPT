function primenumber() {
    let number = document.getElementById("prime").value;

    let flag = true;
    for (let i = 2; i < number; i++) {
        if (number % i == 0) {
            flag = false
        }
    }

    if (flag == true) {
        document.getElementById("res").innerHTML = "this is a prime number";
    }
    else {
        document.getElementById("res").innerHTML = "this is a not prime number"
    }
}