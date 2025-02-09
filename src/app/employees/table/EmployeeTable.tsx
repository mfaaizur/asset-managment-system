import { DataTable } from "@/components/ui/datatable";
import { createLocationColumns } from "./EmployeeCloumns";
import { useEffect, useState } from "react";

export const EmployeesTable = () => {

  const columns = createLocationColumns();

  const [Employees, setEmployees] = useState<any>([]);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        // const data = await getEmployee();
        // setEmployees(data || []);
      } catch (error) {
        setEmployees([]);
      }
    };

    fetchEmployees();
  }, []);



  const handleBatchUpdate = async (updatedRows: any[]) => {
    try {
      // await UpdateEmployees(updatedRows as any);
      // const data = await getEmployees();
      // setEmployees(data || []);
    } catch (error) {
      console.error("Failed to update", error);
    }
  };

  return (
    <>
      <DataTable
        columns={columns}
        data={Employees}
        onBatchUpdate={handleBatchUpdate}
        searchableColumns={['name']} 
      />
    </>
  );
};
