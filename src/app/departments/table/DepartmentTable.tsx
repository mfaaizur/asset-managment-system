import { DataTable } from "@/components/ui/datatable";
import { createDepartmentColumns } from "./DepartmentColumns";
import { useEffect, useState } from "react";
import { useDepartment } from "@/hooks/useDepartment";

export const DepartmentTable = ({departments}: {departments: any}) => {

  const columns = createDepartmentColumns();

  // const [Department, setDepartment] = useState<any>([]);
  // const { getDepartment } = useDepartment();

  // const fetchDepartment = async () => {
  //   try {
  //      const data = await getDepartment();
  //      //console.log(data, "employeeresponse");
  //      setDepartment(data || []);
  //   } catch (error) {
  //     setDepartment([]);
  //   }
  // };

  // useEffect(() => {
  //   fetchDepartment();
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
        data={departments}
        onBatchUpdate={handleBatchUpdate}
        searchableColumns={['departmentName']} 
      />
    </>
  );
};
