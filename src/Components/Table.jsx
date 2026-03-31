import { useEffect, useState } from "react";

const Table = ({ data, columns }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [sortColumn, setSortColumn] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredData = data.filter((row) =>
    columns.some((column) =>
      row[column.key]
        ?.toString()
        ?.toLowerCase()
        .includes(debouncedSearchTerm.toLowerCase()),
    ),
  );

  const handleSort = (columnKey) => {
    if (sortColumn === columnKey) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(columnKey);
      setSortOrder("asc");
    }
  };

  const clearSort = () => {
    setSortColumn(null);
    setSortOrder("asc");
  };

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortColumn) return 0;

    let valA = a[sortColumn];
    let valB = b[sortColumn];

    if (valA == null) return -1;
    if (valB == null) return 1;

    valA = valA.toString().toLowerCase();
    valB = valB.toString().toLowerCase();

    if (valA < valB) return sortOrder === "asc" ? -1 : 1;
    if (valA > valB) return sortOrder === "asc" ? 1 : -1;

    return 0;
  });

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={`${sortColumn ? "w-40" : "w-60"} px-4 py-2 border border-gray-300 rounded-lg`}
        />
        {sortColumn && (
          <button
            onClick={clearSort}
            className="px-3 py-2 border border-gray-400 rounded-lg hover:bg-amber-100"
          >
            Clear Sort
          </button>
        )}
      </div>

      <table className="border border-collapse border-gray-400 text-center rounded-lg bg-white shadow-lg">
        <caption className="mb-3 text-lg font-semibold">
          Reusable Table Component
        </caption>

        <thead className="bg-gray-200">
          <tr>
            {columns.map((item) => (
              <th
                key={item.key}
                onClick={() => handleSort(item.key)}
                className={`border border-gray-400 px-4 py-2 cursor-pointer select-none ${
                  sortColumn === item.key ? "bg-amber-200" : ""
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  {item.header}
                  <span className="text-xs">
                    {sortColumn === item.key
                      ? sortOrder === "asc"
                        ? "▲"
                        : "▼"
                      : "⇅"}
                  </span>
                </div>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {sortedData.map((row) => (
            <tr key={row.id} className="hover:bg-gray-50">
              {columns.map((column) => (
                <td
                  key={column.key + row.id}
                  className={`border border-gray-300 px-4 py-2 ${
                    sortColumn === column.key ? "bg-amber-100" : ""
                  }`}
                >
                  {row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>

        <tfoot className="bg-gray-100">
          <tr>
            <td colSpan={columns.length} className="px-4 py-2 font-medium">
              &copy; Digitivity Solutions
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default Table;
