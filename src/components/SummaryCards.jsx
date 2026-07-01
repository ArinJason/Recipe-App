function SummaryCards({ expenses }) {
  const totalSpent = expenses.reduce(
    (sum, exp) => sum + Number(exp.amount),
    0
  );

  const food = expenses
    .filter((e) => e.category === "Food")
    .reduce((a, b) => a + Number(b.amount), 0);

  const travel = expenses
    .filter((e) => e.category === "Travel")
    .reduce((a, b) => a + Number(b.amount), 0);

  const bills = expenses
    .filter((e) => e.category === "Bills")
    .reduce((a, b) => a + Number(b.amount), 0);

  const others = expenses
    .filter((e) => e.category === "Others")
    .reduce((a, b) => a + Number(b.amount), 0);

  const cardStyle =
    "bg-white rounded-lg shadow p-4 text-center";

  return (
    <div className="grid md:grid-cols-5 gap-4 mb-5">
      <div className={cardStyle}>
        <h3>Total</h3>
        <p className="font-bold text-xl">
          ₹{totalSpent}
        </p>
      </div>

      <div className={cardStyle}>
        <h3>Food</h3>
        <p>₹{food}</p>
      </div>

      <div className={cardStyle}>
        <h3>Travel</h3>
        <p>₹{travel}</p>
      </div>

      <div className={cardStyle}>
        <h3>Bills</h3>
        <p>₹{bills}</p>
      </div>

      <div className={cardStyle}>
        <h3>Others</h3>
        <p>₹{others}</p>
      </div>
    </div>
  );
}

export default SummaryCards;