import { DataTable } from "@/components/ui/datatable";
import { createEmployeeColumns } from "./EmployeeCloumns";
import { useEffect, useState } from "react";
import { useEmployee } from "@/hooks/useEmployee";

export const EmployeesTable = ({employees}:{employees:any}) => {

  const columns = createEmployeeColumns();

  // const [Employees, setEmployees] = useState<any>([]);
  // const { getEmployee } = useEmployee();

  // const fetchEmployees = async () => {
  //   try {
  //      const data = await getEmployee();
  //      //console.log(data, "employeeresponse");
  //      setEmployees(data || []);
  //   } catch (error) {
  //     setEmployees([]);
  //   }
  // };

  // useEffect(() => {
  //      fetchEmployees();
  // }, []);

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
        data={employees}
        onBatchUpdate={handleBatchUpdate}
        searchableColumns={['name']} 
      />
    </>
  );
};
