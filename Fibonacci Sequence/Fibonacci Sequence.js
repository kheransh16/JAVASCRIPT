function fibonacci(){
    let name = document.getElementById("name").value
    let a = 0
    let b = 1
    let result;
    for(let i=2; i<name; i++){
        result = a+b
        a = b
        b = result
    }
    document.getElementById("res").innerHTML=result
}
