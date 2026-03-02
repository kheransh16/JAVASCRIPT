const array = [];
function sorting() {
    let name = document.getElementById("name").value
    array.push(name)

    let ascending = array.sort(function (a, b) { return a - b })
    document.getElementById("res").innerHTML = ascending

    let descending = array.sort(function (a, b) { return b - a })
    document.getElementById("res1").innerHTML = descending

}