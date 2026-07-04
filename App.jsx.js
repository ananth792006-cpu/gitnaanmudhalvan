import React, { useState } from "react";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Expense");

  const addTransaction = () => {
    if (!title || !amount) {
      alert("Please fill all fields");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      title,
      amount: Number(amount),
      type,
    };

    setTransactions([...transactions, newTransaction]);
    setTitle("");
    setAmount("");
  };

  const totalIncome = transactions
    .filter((item) => item.type === "Income")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = transactions
    .filter((item) => item.type === "Expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Daily Expense Analytics Dashboard</h1>

      <input
        type="text"
        placeholder="Description"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option>Income</option>
        <option>Expense</option>
      </select>

      <button onClick={addTransaction}>Add</button>

      <hr />

      <h2>Dashboard Summary</h2>
      <p>Total Income: ₹{totalIncome}</p>
      <p>Total Expense: ₹{totalExpense}</p>
      <p>Balance: ₹{balance}</p>

      <hr />

      <h2>Transactions</h2>

      <ul>
        {transactions.map((item) => (
          <li key={item.id}>
            {item.title} - ₹{item.amount} ({item.type})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;