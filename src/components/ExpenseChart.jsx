import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function ExpenseChart({ expenses }) {
  const totals = {};

  expenses.forEach((expense) => {
    totals[expense.category] =
      (totals[expense.category] || 0) +
      Number(expense.amount);
  });

  const data = Object.keys(totals).map((key) => ({
    name: key,
    value: totals[key],
  }));

  const COLORS = [
    "#22c55e",
    "#3b82f6",
    "#ef4444",
    "#a855f7",
  ];

  return (
    <div className="bg-white rounded-lg shadow p-5 mb-5">
      <h2 className="text-xl font-semibold mb-3">
        Expense Distribution
      </h2>

      <div className="h-80">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              outerRadius={100}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[index % COLORS.length]
                  }
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ExpenseChart;