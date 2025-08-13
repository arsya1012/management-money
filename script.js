document.addEventListener('DOMContentLoaded', () => {
    const transactionForm = document.getElementById('transactionForm');
    const amountInput = document.getElementById('amount');
    const descriptionInput = document.getElementById('description');
    const transactionTypeSelect = document.getElementById('transactionType');
    const transactionBody = document.getElementById('transactionBody');
    const totalIncomeDisplay = document.getElementById('totalIncome');
    const totalExpenseDisplay = document.getElementById('totalExpense');
    const currentBalanceDisplay = document.getElementById('currentBalance');
    const clearDataButton = document.getElementById('clearData');
    const darkModeToggle = document.getElementById('darkModeToggle');
    const realtimeClock = document.getElementById('realtimeClock');

    let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

    function updateUI() {
        transactionBody.innerHTML = '';
        let totalIncome = 0;
        let totalExpense = 0;

        transactions.forEach((transaction, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${transaction.date}</td>
                <td>${transaction.description}</td>
                <td>${transaction.amount}</td>
                <td><button onclick="deleteTransaction(${index})">Hapus</button></td>
            `;
            transactionBody.appendChild(row);

            if (transaction.type === 'income') {
                totalIncome += transaction.amount;
            } else {
                totalExpense += transaction.amount;
            }
        });

        totalIncomeDisplay.textContent = totalIncome;
        totalExpenseDisplay.textContent = totalExpense;
        currentBalanceDisplay.textContent = totalIncome - totalExpense;
    }

    function saveToLocalStorage() {
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }

    transactionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const amount = parseFloat(amountInput.value);
        const description = descriptionInput.value;
        const date = new Date().toLocaleString();
        const type = transactionTypeSelect.value;

        transactions.push({ amount, description, date, type });
        saveToLocalStorage();
        updateUI();

        amountInput.value = '';
        descriptionInput.value = '';
    });

    clearDataButton.addEventListener('click', () => {
        if (confirm('Apakah Anda yakin ingin menghapus semua data?')) {
            transactions = [];
            saveToLocalStorage();
            updateUI();
        }
    });

    window.deleteTransaction = (index) => {
        transactions.splice(index, 1);
        saveToLocalStorage();
        updateUI();
    };

    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
    });

    function updateClock() {
        const now = new Date();
        realtimeClock.textContent = now.toLocaleTimeString();
    }

    setInterval(updateClock, 1000);
    updateUI();
});
