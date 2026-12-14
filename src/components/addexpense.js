import { useState } from "react";

function AddExpense({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || Number(amount) <= 0 || !type) {
      alert("Please enter title, amount and select Income or Expense");
      return;
    }

    onAdd({ id: Date.now(), title: title.trim(), amount: Number(amount), type });
    setTitle("");
    setAmount("");
    setType("");
  };

  return (
    <div className="section">
      <h3 className="heading">Add new transaction</h3>
      <form className="form" onSubmit={handleSubmit}>
        <label>Title</label>
        <input
          type="text"
          placeholder="Enter title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Amount</label>
        <input
          type="number"
          placeholder="Enter amount..."
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <label className="radio">
          <input
            type="radio"
            name="type"
            checked={type === "income"}
            onChange={() => setType("income")}
          />
          Income
        </label>

        <label className="radio">
          <input
            type="radio"
            name="type"
            checked={type === "expense"}
            onChange={() => setType("expense")}
          />
          Expense
        </label>

        <button type="submit">Add transaction</button>
      </form>
    </div>
  );
}

export default AddExpense;