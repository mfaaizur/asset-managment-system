"use client";

import { Button } from "@/components/ui/Button";
import { useModal } from "@/store/features/modal/hooks";
import AddDepartmentModal from "./AddDepartmentModal";
import { DepartmentTable } from "./table/DepartmentTable";
import { useDepartment } from "@/hooks/useDepartment";

export default function DepartmentPage() {

  const { activeModal, closeModal, openModal } = useModal();
  const { addDepartment } = useDepartment();

  const handleAdd = async (data: { departmentName: string ; }) => {

    //console.log(data, "data");
    await addDepartment(data);
    closeModal();
  };

  return (
    <>
       <Button onClick={() => openModal("addDepartment")} className="m-1 mb-2">
       Add Department
      </Button>

      <AddDepartmentModal
        open={activeModal === "addDepartment"}
        onClose={closeModal}
        onSubmit={handleAdd}
      />
    
      <DepartmentTable  />
    </>
  );
}
