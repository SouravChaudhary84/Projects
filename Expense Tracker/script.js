// 👇 Sabse pehle UI ke elements ko select kar rahe hain
const totalExpense = document.getElementById("total-expense");
const textInput = document.getElementById("text");
const amountInput = document.getElementById("amount");
const expenseContainer = document.querySelector(".expenses");
const transactionForm = document.getElementById("add-transaction-form");

// 👇 Sabhi transactions ko store karne ke liye ek array
let allTransactions = [];

// ----------------- RENDER TRANSACTION -----------------
const renderTransaction = (transaction) => {
  // 1. Naya div create kar rahe hain har transaction ke liye
  const expenseList = document.createElement("div");
  expenseList.classList.add("expense");
  expenseList.setAttribute("id", transaction.id); // unique id laga rahe hain

  // 2. Dekh rahe hain ye income hai ya expense
  const type = transaction.amount > 0 ? "credit" : "debit"; // agar amount positive hai to credit warna debit
  const sign = transaction.amount > 0 ? "+" : "-"; // positive -> +, negative -> -
  const status = transaction.amount > 0 ? "C" : "D"; // C = Credit, D = Debit

  // 3. Transaction ka HTML add karna
  expenseList.innerHTML = `
    <div class="left-el">
      <p>${transaction.text}</p>
      <p>${sign} ₹ ${Math.abs(transaction.amount)}</p>
    </div>
    <div class="status ${type}">${status}</div>
  `;

  // 4. Ab transaction ko UI me add karna
  expenseContainer.appendChild(expenseList);
};

// ----------------- UPDATE BALANCE -----------------
const updateBalance = () => {
  // 1. Sare transactions ke sirf amount nikal rahe hain (array banega)
  const amounts = allTransactions.map((transaction) => transaction.amount);
  console.log(amounts);

  // 2. Total balance nikalna (reduce se)
  const total = amounts.reduce((acc, item) => acc + item, 0); 
  totalExpense.textContent = `₹ ${total.toFixed(2)}`;

  // 3. Sirf earnings filter kar ke sum
  const earnings = amounts
    .filter((amount) => amount > 0)
    .reduce((acc, amount) => acc + amount, 0)
    .toFixed(2);

  // 4. Sirf expenses filter kar ke sum
  const expenses = amounts
    .filter((amount) => amount < 0)
    .reduce((acc, amount) => acc + amount, 0)
    .toFixed(2);

  // 5. UI me update karna
  document.querySelector(".btn-earnings p").textContent = `₹ ${earnings}`;
  document.querySelector(".btn-expenses p").textContent = `₹ ${expenses}`;
};

// ----------------- FORM SUBMIT -----------------
transactionForm.addEventListener("submit", (e) => {
  e.preventDefault(); // page reload hone se rokna

  const text = textInput.value;
  const amount = parseFloat(amountInput.value);

  // Validation (agar text empty ya amount invalid hai to alert karega)
  if (text === "" || isNaN(amount) || amount === 0) {
    alert("Please enter valid text and amount.");
    return;
  }

  // Transaction object banana
  const transaction = {
    id: Date.now(), // unique id
    text: text,
    amount: amount,
  };

  // Transaction ko render aur array me add karna
  renderTransaction(transaction);
  allTransactions.push(transaction);

  // Balance update karna
  updateBalance();

  // Form inputs reset karna
  textInput.value = "";
  amountInput.value = "";
});
