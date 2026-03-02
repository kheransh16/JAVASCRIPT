
function findcommon() {
    let a1 = document.getElementById("common1").value.split(",").map(Number);
    let a2 = document.getElementById("common2").value.split(",").map(Number);

    let intersection = a1.filter(item => a2.includes(item));

    document.getElementById("result").innerText = "Common Elements: " + intersection.join(", ");
}
