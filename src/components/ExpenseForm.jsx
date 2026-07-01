import { useState } from "react";

function ExpenseForm({ addExpense }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount || !date || !note) return;

    addExpense({
      id: Date.now(),
      amount: Number(amount),
      category,
      date,
      note,
    });

    setAmount("");
    setDate("");
    setNote("");
    setCategory("Food");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-lg shadow mb-5"
    >
      <div className="grid md:grid-cols-4 gap-3">
        <input
          type="number"
          placeholder="Amount"
          className="border p-2 rounded"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Bills</option>
          <option>Others</option>
        </select>

        <input
          type="date"
          className="border p-2 rounded"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="text"
          placeholder="Note"
          className="border p-2 rounded"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>

      <button
        className="bg-blue-600 text-white px-5 py-2 rounded mt-4"
      >
        Add Expense
      </button>
    </form>
  );
}

export default ExpenseForm;