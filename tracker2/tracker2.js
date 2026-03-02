let transactions = [];

function budjettracker() {
    let name = document.getElementById("name").value;
    let amount = document.getElementById("amount").value;

    if (name === "" || amount === "") {
        alert("Please enter name and amount");
        return;
    }

    amount = Number(amount);

    transactions.push({ name, amount });

    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";

    updateUI();
}

function updateUI() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
        let li = document.createElement("li");
        li.innerHTML = `${t.name} <span>${t.amount > 0 ? "+" : ""}${t.amount}</span>`;
        list.appendChild(li);

        if (t.amount > 0) {
            income += t.amount;
        } else {
            expense += t.amount;
        }
    });

    let total = income + expense;

    document.getElementById("inc").innerText = "+$" + income.toFixed(2);
    document.getElementById("ex").innerText = "-$" + Math.abs(expense).toFixed(2);
    document.getElementById("total").innerText = "$" + total.toFixed(2);
}
