function merge() {


    let a1 = document.getElementById("merge1").value.split(",").map(Number);

    let a2 = document.getElementById("merge2").value.split(",").map(Number);

    let merged = [...a1, ...a2].sort((a, b) => a - b);

    document.getElementById("result").innerText = "Merged: " + merged.join(", ");


}                                                   