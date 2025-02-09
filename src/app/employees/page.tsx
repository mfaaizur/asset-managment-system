"use client";

import { Button } from "@/components/ui/button";
import { useModal } from "@/store/features/modal/hooks";
import AddEmployeeModal from "./AddEmployeeModal";
import { EmployeesTable } from "./table/EmployeeTable";

export default function LocationsPage() {
  const { activeModal, closeModal, openModal } = useModal();

  const handleAdd = async (data: { name: string; }) => {


    closeModal();
  };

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
    
      <EmployeesTable  />
    </>
  );
}
