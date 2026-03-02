
function Duplicates() {
    let input = document.getElementById("Duplicates").value;
    let arr = input.split(",").map(Number);

    let uniqueArr = [...new Set(arr)];

    document.getElementById("result").innerText = "result: " + uniqueArr.join(", ");
}