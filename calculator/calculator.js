function display(val) {
    document.getElementById("c1").value += val;
}
function clearScreen() {
    document.getElementById("c1").value = "";
}
function solve() {
    let x = document.getElementById("c1").value;
    let y = eval(x)
    document.getElementById("c1").value = y;
}

function parentage() {
    let x = document.getElementById("c1").value;
    let y = eval(x)
    let taka = y / 100

    document.getElementById("c1").value = taka

}

function backspace() {
    let current = document.getElementById("c1").value;
    document.getElementById("c1").value = current.slice(0, -1);
}

