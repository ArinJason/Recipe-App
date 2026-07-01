function ExpenseList({
  expenses,
  deleteExpense,
}) {
  return (
    <div className="bg-white rounded-lg shadow p-5">
      <h2 className="text-xl font-semibold mb-4">
        Expenses
      </h2>

      {expenses.length === 0 ? (
        <p>No expenses found.</p>
      ) : (
        expenses.map((expense) => (
          <div
            key={expense.id}
            className="border rounded p-3 mb-3 flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold">
                {expense.category}
              </h3>

              <p>₹{expense.amount}</p>

              <p>{expense.note}</p>

              <p className="text-sm text-gray-500">
                {expense.date}
              </p>
            </div>

            <button
              onClick={() =>
                deleteExpense(expense.id)
              }
              className="bg-red-500 text-white px-3 py-2 rounded"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default ExpenseList;