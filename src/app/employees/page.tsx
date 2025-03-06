"use client";

import { Button } from "@/components/ui/Button";
import { useModal } from "@/store/features/modal/hooks";
import AddEmployeeModal from "./AddEmployeeModal";
import { EmployeesTable } from "./table/EmployeeTable";
import { useEmployee } from "@/hooks/useEmployee";
import { useEffect, useState } from "react";

export default function EmployeePage() {

  const { activeModal, closeModal, openModal } = useModal();
  const { addEmployee, getEmployee } = useEmployee();

  const handleAdd = async (data: { name: string, departmentId: number, managerId?: number ; }) => {

    //console.log(data, "data");
    await addEmployee(data);
    fetchEmployees();

    closeModal();
  };

  const [Employees, setEmployees] = useState<any>([]);
  const fetchEmployees = async () => {
    try {
        const data = await getEmployee();
        //console.log(data, "employeeresponse");
        setEmployees(data || []);
    } catch (error) {
      setEmployees([]);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <>
       <Button onClick={() => openModal("addEmployee")} className="m-1 mb-2">
       Add Employee
      </Button>

      <AddEmployeeModal
        open={activeModal === "addEmployee"}
        onClose={closeModal}
        onSubmit={handleAdd}
      />
  
      <EmployeesTable employees={Employees} />
    </>
  );
}
