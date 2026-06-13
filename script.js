// Default Values

let balance = Number(localStorage.getItem("walletBalance")) || 2450;
let totalAdded = Number(localStorage.getItem("totalAdded")) || 5000;
let totalUsed = Number(localStorage.getItem("totalUsed")) || 2550;

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];


// Load Data

window.onload = function(){

    updateUI();

    renderTransactions();

};


// Quick Buttons

function quickAdd(amount){

    document.getElementById("amount").value = amount;

}


// Add Money

function addMoney(){

    const amountInput =
    document.getElementById("amount");

    const amount =
    Number(amountInput.value);

    if(amount <= 0){

        alert("Enter valid amount");

        return;

    }

    balance += amount;

    totalAdded += amount;

    const now =
    new Date().toLocaleString();

    transactions.unshift({

        date: now,

        description: "Money Added",

        type: "Credit",

        amount: amount,

        balance: balance

    });

    saveData();

    updateUI();

    renderTransactions();

    amountInput.value = "";

}


// Demo Debit Function

function debitMoney(amount, description){

    balance -= amount;

    totalUsed += amount;

    const now =
    new Date().toLocaleString();

    transactions.unshift({

        date: now,

        description: description,

        type: "Debit",

        amount: amount,

        balance: balance

    });

    saveData();

    updateUI();

    renderTransactions();

}


// Update UI

function updateUI(){

    document.getElementById("balance")
    .innerText =
    balance.toLocaleString("en-IN",{
        minimumFractionDigits:2
    });

    document.getElementById("totalAdded")
    .innerText =
    "₹ " +
    totalAdded.toLocaleString("en-IN",{
        minimumFractionDigits:2
    });

    document.getElementById("totalUsed")
    .innerText =
    "₹ " +
    totalUsed.toLocaleString("en-IN",{
        minimumFractionDigits:2
    });

    document.getElementById("transactionCount")
    .innerText =
    transactions.length;

}


// Render Table

function renderTransactions(){

    const table =
    document.getElementById("historyTable");

    table.innerHTML = "";

    transactions.forEach(item => {

        table.innerHTML += `

        <tr>

            <td>${item.date}</td>

            <td>${item.description}</td>

            <td>

                <span class="${
                    item.type === "Credit"
                    ? "credit"
                    : "debit"
                }">

                    ${item.type}

                </span>

            </td>

            <td>

                ${
                    item.type === "Credit"
                    ? "+"
                    : "-"
                }

                ₹${item.amount.toLocaleString()}

            </td>

            <td>

                ₹${item.balance.toLocaleString()}

            </td>

        </tr>

        `;

    });

}


// Save

function saveData(){

    localStorage.setItem(
        "walletBalance",
        balance
    );

    localStorage.setItem(
        "totalAdded",
        totalAdded
    );

    localStorage.setItem(
        "totalUsed",
        totalUsed
    );

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}