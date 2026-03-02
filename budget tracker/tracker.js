
let records = [];
let index = 1;

function add() {
    let kind = document.getElementById("kind").value;
    let title = document.getElementById("title").value;
    let money = Number(document.getElementById("money").value);

    if (title === "" || money <= 0) {
        alert("Enter valid data");
        return;
    }

    let obj = {
        id: index++,
        name: title,
        amount: money,
        type: kind
    };

    records.push(obj);
    show();
    calc();

    title.value = "";
    money.value = "";
}

function show() {
    let tbody = document.getElementById("data");
    tbody.innerHTML = "";

    for (let i = 0; i < records.length; i++) {
        let r = records[i];

        let row = `
      <tr>
        <td>${r.id}</td>
        <td>${r.name}</td>
        <td>${r.amount}</td>
        <td>${r.type === "income" ? "+" : "-"}</td>
        <td><button onclick="remove(${r.id})">X</button></td>
      </tr>
    `;

        tbody.innerHTML += row;
    }
}

function remove(id) {
    records = records.filter(r => r.id !== id);
    show();
    calc();
}

function calc() {
    let inc = 0, exp = 0;

    for (let i = 0; i < records.length; i++) {
        if (records[i].type === "income") inc += records[i].amount;
        else exp += records[i].amount;
    }

    document.getElementById("in").innerText = inc;
    document.getElementById("ex").innerText = exp;
    document.getElementById("bal").innerText = inc - exp;
}

