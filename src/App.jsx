import Table from "./Components/Table";
import { data, columns } from "./utils/tableData.js";
import { employeeData, employeeColumns } from "./utils/empData.js";

const App = () => {
  return (
    <div className="flex justify-center items-center min-h-screen gap-10 flex-col md:flex-row">
      <Table data={data} columns={columns} />
      <Table data={employeeData} columns={employeeColumns} />
    </div>
  );
};

export default App;