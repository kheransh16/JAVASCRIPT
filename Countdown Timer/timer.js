let timer;

function startTimer() {
    let time = document.getElementById("seconds").value;
    time = Number(time);

    clearInterval(timer);

    timer = setInterval(function () {
        if (time <= 0) {
            clearInterval(timer);
            document.getElementById("display").innerText = "Time's Up!";
        } else {
            document.getElementById("display").innerText = "Time Left: " + time + " seconds";
            time--;
        }
    }, 1000);
}