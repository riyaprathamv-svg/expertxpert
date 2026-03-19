// -----------------------
// GLOBAL DATA
// -----------------------

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

let onlineBudget = parseFloat(localStorage.getItem("onlineBudget")) || 0;
let cashBudget = parseFloat(localStorage.getItem("cashBudget")) || 0;

let username = localStorage.getItem("username") || "User";

let pieChart;

// -----------------------
// SECTION SWITCHING
// -----------------------

function showSection(id) {
    document.querySelectorAll(".section").forEach(sec => {
        sec.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");

    if (id === "reports") {
        loadChart();
    }
}

// -----------------------
// USER
// -----------------------

function saveUser() {
    const name = document.getElementById("username").value;
    if (!name) return;
    username = name;
    localStorage.setItem("username", name);
    document.getElementById("displayUser").innerText = name;
}

// -----------------------
// SET BUDGETS
// -----------------------

function setOnlineBudget() {
    const value = parseFloat(document.getElementById("onlineBudgetInput").value);
    if (!value) return alert("Enter valid online budget");
    onlineBudget = value;
    localStorage.setItem("onlineBudget", onlineBudget);
    updateUI();
}

function setCashBudget() {
    const value = parseFloat(document.getElementById("cashBudgetInput").value);
    if (!value) return alert("Enter valid cash budget");
    cashBudget = value;
    localStorage.setItem("cashBudget", cashBudget);
    updateUI();
}

// -----------------------
// ADD EXPENSE
// -----------------------

function addExpense() {
    const desc = document.getElementById("desc").value;
    const amount = parseFloat(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    const paymentMode = document.getElementById("paymentMode").value;

    if (!desc || !amount) return alert("Fill all fields");

    expenses.push({ desc, amount, category, paymentMode });
    localStorage.setItem("expenses", JSON.stringify(expenses));

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";

    updateUI();
}

// -----------------------
// DELETE EXPENSE
// -----------------------

function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    updateUI();
}

// -----------------------
// UPDATE UI
// -----------------------

function updateUI() {

    let total = 0;
    let onlineTotal = 0;
    let cashTotal = 0;

    expenses.forEach(e => {
        total += e.amount;

        if (e.paymentMode === "Online") {
            onlineTotal += e.amount;
        } else {
            cashTotal += e.amount;
        }
    });

    // TOTAL
    document.getElementById("totalSpent").innerText = "₹" + total;

    // ONLINE
    document.getElementById("onlineRemaining").innerText =
        "₹" + (onlineBudget - onlineTotal);

    let onlinePercent = onlineBudget ? (onlineTotal / onlineBudget) * 100 : 0;
    document.getElementById("onlineBar").style.width = onlinePercent + "%";

    // CASH
    document.getElementById("cashRemaining").innerText =
        "₹" + (cashBudget - cashTotal);

    let cashPercent = cashBudget ? (cashTotal / cashBudget) * 100 : 0;
    document.getElementById("cashBar").style.width = cashPercent + "%";

    // Transaction list
    const list = document.getElementById("transactionList");
    list.innerHTML = "";

    expenses.forEach((e, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${e.desc} - ₹${e.amount} (${e.category}) [${e.paymentMode}]
            <button onclick="deleteExpense(${index})">X</button>
        `;
        list.appendChild(li);
    });

    document.getElementById("displayUser").innerText = username;
}

// -----------------------
// CHART
// -----------------------

function loadChart() {
    const ctx = document.getElementById("pieChart");
    if (!ctx) return;

    const categoryTotals = {};

    expenses.forEach(e => {
        categoryTotals[e.category] =
            (categoryTotals[e.category] || 0) + e.amount;
    });

    if (pieChart) pieChart.destroy();

    pieChart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: Object.keys(categoryTotals),
            datasets: [{
                data: Object.values(categoryTotals),
                backgroundColor: [
                    "#ff6384",
                    "#36a2eb",
                    "#ffce56",
                    "#4bc0c0",
                    "#9966ff"
                ]
            }]
        }
    });
}

// -----------------------
// RESET ALL
// -----------------------

function resetAll() {
    if (!confirm("Are you sure?")) return;

    localStorage.clear();
    expenses = [];
    onlineBudget = 0;
    cashBudget = 0;
    username = "User";

    updateUI();
}

// -----------------------
// INITIAL LOAD
// -----------------------

window.onload = function () {
    updateUI();
};