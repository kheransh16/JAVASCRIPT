const array = [];
function sl() {
    let name = document.getElementById("name").value
    array.push(name)

    let ascending = array.sort(function (a, b) { return a - b })
    document.getElementById("res").innerHTML = ascending

    let small =ascending [0]
    document.getElementById("res1").innerHTML = "Small Number :- " + small
   
    let large= ascending [ascending.length-1]
    document.getElementById("res2").innerHTML =  "Large Number :- " + large
}