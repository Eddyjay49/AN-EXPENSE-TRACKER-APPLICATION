// Get HTML elements by their ID and store them in variables
const currencyHolder = document.getElementById("currency");
const balanceHolder = document.getElementById("balance");

const income = document.getElementById("income");
const expense = document.getElementById("expense");

const trnxAmount = document.getElementById("amount");
const trnxName = document.getElementById("name");

const saveButton = document.getElementById("save");
const displayList = document.getElementById("list_of_transactions");

const cancelButton = document.getElementById("cancel");

// Default values
let symbol = "$";                   // The money symbol used (like $ or ₦)
let listOfTransactions = [];        // To store all income and expense records
let balance = 0;                    // Starting balance
let editIndex = -1;                 // Used to track which transaction is being edited

// Function to edit a transaction
function edit(i) {
    cancelButton.style.display = "block";       // Show cancel button
    editIndex = i;                              // Store index of item being edited
    trnxName.value = listOfTransactions[i].name;    // Fill input with transaction name
    trnxAmount.value = listOfTransactions[i].amount; // Fill input with amount

    // Check which type it is and select the right radio button
    if (listOfTransactions[i].type === "income") {
        income.checked = true;
    } else {
        expense.checked = true;
    }
}

// Function to delete a transaction
function del(i) {
    // Keep all transactions except the one with the given index
    listOfTransactions = listOfTransactions.filter((e, index) => i !== index);
    render(); // Re-display everything
}

// Save data to browser storage (so it stays even after refresh)
function saveData() {
    localStorage.setItem("symbol", symbol);
    localStorage.setItem("balance", balance);
    localStorage.setItem("list", JSON.stringify(listOfTransactions)); // Convert array to string
}

// Load saved data from browser storage
function loadData() {
    symbol = localStorage.getItem("symbol") || "$";
    listOfTransactions = JSON.parse(localStorage.getItem("list")) || [];
    balance = Number(localStorage.getItem("balance")) || 0;
}

// Function to show (render) all transactions on screen
function render() {
    // Recalculate balance
    balance = listOfTransactions.reduce((total, trnx) => {
        if (trnx.type === "expense") {
            return total - trnx.amount; // Subtract expenses
        } else {
            return total + trnx.amount; // Add income
        }
    }, 0);

    // Clear what’s on the display list before showing new content
    displayList.innerHTML = "";

    // If there are no transactions
    if (listOfTransactions.length === 0) {
        displayList.innerHTML = "No transactions found";
    } else {
        // Show each transaction one by one
        listOfTransactions.forEach((e, i) => {
            const listClass = e.type === "income" ? "transactionIncome" : "transactionExpense";
            displayList.innerHTML += `
                <li class="${listClass}">
                    <p class="${e.type}">${e.name}</p>
                    <div class="right_side">
                        <p>${symbol}${e.amount}</p>
                        <button onclick="edit(${i})"><i class="fa-solid fa-pen-to-square"></i></button>
                        <button onclick="del(${i})"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </li>`;
        });
    }

    // Update displayed balance and symbol
    currencyHolder.innerHTML = symbol;
    balanceHolder.innerHTML = balance;

    // Save new data to local storage
    saveData();
}

// When cancel button is clicked
cancelButton.addEventListener("click", () => {
    editIndex = -1; // Stop editing
    trnxAmount.value = ""; // Clear input
    trnxName.value = "";   // Clear input
    cancelButton.style.display = "none"; // Hide cancel button
});

// When save button is clicked
saveButton.addEventListener("click", function() {
    // Check if inputs are valid
    if (trnxName.value == "" || Number(trnxAmount.value) <= 0) {
        alert("can't do this");
        return;
    }

    // Create a new transaction object
    let transaction = {
        name: trnxName.value,
        amount: Number(trnxAmount.value),
        type: income.checked ? "income" : "expense" // check which radio button is selected
    };

    // If not editing, add new transaction
    if (editIndex == -1)
        listOfTransactions.push(transaction);
    else
        // If editing, replace the existing one
        listOfTransactions[editIndex] = transaction;

    // Reset form and re-display list
    editIndex = -1;
    trnxAmount.value = "";
    trnxName.value = "";
    render();
    cancelButton.style.display = "none";
});

// Load saved data and display it when the page opens
loadData();
render();
