import { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Filters from "./components/Filters";
import SummaryCards from "./components/SummaryCards";
import ExpenseChart from "./components/ExpenseChart";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [categoryFilter, setCategoryFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortType, setSortType] = useState("newest");

  const [dateFilter, setDateFilter] = useState("");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  let filteredExpenses = expenses.filter((expense) => {
    const categoryMatch =
      categoryFilter === "All" ||
      expense.category === categoryFilter;

    const searchMatch =
      expense.note
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const dateMatch =
      !dateFilter || expense.date === dateFilter;

    const minMatch =
      !minAmount ||
      expense.amount >= Number(minAmount);

    const maxMatch =
      !maxAmount ||
      expense.amount <= Number(maxAmount);

    return (
      categoryMatch &&
      searchMatch &&
      dateMatch &&
      minMatch &&
      maxMatch
    );
  });

  filteredExpenses.sort((a, b) => {
    switch (sortType) {
      case "highest":
        return b.amount - a.amount;

      case "lowest":
        return a.amount - b.amount;

      case "oldest":
        return new Date(a.date) - new Date(b.date);

      default:
        return new Date(b.date) - new Date(a.date);
    }
  });

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-6">
          Smart Expense Tracker
        </h1>

        <ExpenseForm addExpense={addExpense} />

        <SummaryCards expenses={expenses} />

        <Filters
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          sortType={sortType}
          setSortType={setSortType}
          dateFilter={dateFilter}
          setDateFilter={setDateFilter}
          minAmount={minAmount}
          setMinAmount={setMinAmount}
          maxAmount={maxAmount}
          setMaxAmount={setMaxAmount}
        />

        <ExpenseChart expenses={filteredExpenses} />

        <ExpenseList
          expenses={filteredExpenses}
          deleteExpense={deleteExpense}
        />
      </div>
    </div>
  );
}

export default App;