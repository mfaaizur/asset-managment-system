"use client";

import { useModal } from "@/store/features/modal/hooks";
import AddItemGroupModal from "./AddItemGroupModal";
import { ItemGroupTable } from "./table/ItemGroupTable";
import { useItemGroup } from "@/hooks/useItemGroup";
import { Button } from "@/components/ui/Button";

import LinksTable from "./table/CollapsableTable"


export default function ItemGroupPage() {

  const { activeModal, closeModal, openModal } = useModal();
  const { addItemGroup } = useItemGroup();

  const handleAdd = async (data: { groupName: string, subGroupId?:number ; }) => {

    //console.log(data, "data");
    await addItemGroup(data);
    closeModal();
  };

  return (
    <>
       <Button onClick={() => openModal("addItemGroup")} className="m-1 mb-2">
       Add Item Group
      </Button>

      <AddItemGroupModal
        open={activeModal === "addItemGroup"}
        onClose={closeModal}
        onSubmit={handleAdd}
      />
    
      <ItemGroupTable  />

      {/* Test table */}
      {/* <LinksTable  /> */}
      
    </>
  );
}
