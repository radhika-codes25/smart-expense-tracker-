const form = document.getElementById("transaction-form");

const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expenseElement = document.getElementById("expense");

const transactionList = document.getElementById("transaction-list");

// Load saved transactions
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Add new transaction
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;

    if (title === "" || amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter valid transaction details.");
        return;
    }

    const transaction = {
        id: Date.now(),
        title: title,
        amount: amount,
        type: type,
        category: category,
        date: new Date().toLocaleDateString()
    };

    transactions.push(transaction);

    saveTransactions();
    updateUI();

    form.reset();
});

// Save data in LocalStorage
function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Update dashboard
function updateUI() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            '<li class="empty-message">No transactions yet.</li>';
    }

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }

        const li = document.createElement("li");
        li.className = "transaction-item";

        const info = document.createElement("div");
        info.className = "transaction-info";

        const name = document.createElement("strong");
        name.textContent = transaction.title;

        const details = document.createElement("small");
        details.textContent = transaction.category + " • " + transaction.date;

        info.appendChild(name);
        info.appendChild(details);

        const amount = document.createElement("span");

        amount.textContent =
            (transaction.type === "income" ? "+ ₹" : "- ₹") +
            transaction.amount;

        amount.className =
            transaction.type === "income"
                ? "amount-income"
                : "amount-expense";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(transaction.id);
        });

        li.appendChild(info);
        li.appendChild(amount);
        li.appendChild(deleteButton);

        transactionList.appendChild(li);

    });

    const balance = totalIncome - totalExpense;

    balanceElement.textContent = "₹" + balance.toLocaleString("en-IN");
    incomeElement.textContent = "₹" + totalIncome.toLocaleString("en-IN");
    expenseElement.textContent = "₹" + totalExpense.toLocaleString("en-IN");
}

// Delete transaction
function deleteTransaction(id) {

    transactions = transactions.filter(function(transaction) {
        return transaction.id !== id;
    });

    saveTransactions();
    updateUI();
}

// Display saved transactions when page opens
updateUI();