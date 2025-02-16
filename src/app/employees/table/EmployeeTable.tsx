import { DataTable } from "@/components/ui/datatable";
import { createEmployeeColumns } from "./EmployeeCloumns";
import { useEffect, useState } from "react";
import { useEmployee } from "@/hooks/useEmployee";

export const EmployeesTable = () => {

  const columns = createEmployeeColumns();

  const [Employees, setEmployees] = useState<any>([]);

  const { getEmployee } = useEmployee();

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
         const data = await getEmployee();
         //console.log(data, "employeeresponse");
         setEmployees(data || []);
      } catch (error) {
        setEmployees([]);
      }
    };

    fetchEmployees();
  }, [Employees]);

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
