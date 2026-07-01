function Filters({
  categoryFilter,
  setCategoryFilter,
  searchTerm,
  setSearchTerm,
  sortType,
  setSortType,
  dateFilter,
  setDateFilter,
  minAmount,
  setMinAmount,
  maxAmount,
  setMaxAmount,
}) {
  return (
    <div className="bg-white p-4 rounded-lg shadow mb-5">
      <h2 className="text-xl font-semibold mb-4">
        Filters
      </h2>

      <div className="grid md:grid-cols-3 gap-3">

        <select
          className="border p-2 rounded"
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(e.target.value)
          }
        >
          <option value="All">All Categories</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Bills">Bills</option>
          <option value="Others">Others</option>
        </select>

        <input
          type="text"
          placeholder="Search Note"
          className="border p-2 rounded"
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
        />

        <select
          className="border p-2 rounded"
          value={sortType}
          onChange={(e) =>
            setSortType(e.target.value)
          }
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="highest">
            Highest Amount
          </option>
          <option value="lowest">
            Lowest Amount
          </option>
        </select>

        <input
          type="date"
          className="border p-2 rounded"
          value={dateFilter}
          onChange={(e) =>
            setDateFilter(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Min Amount"
          className="border p-2 rounded"
          value={minAmount}
          onChange={(e) =>
            setMinAmount(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Max Amount"
          className="border p-2 rounded"
          value={maxAmount}
          onChange={(e) =>
            setMaxAmount(e.target.value)
          }
        />
      </div>
    </div>
  );
}

export default Filters;  