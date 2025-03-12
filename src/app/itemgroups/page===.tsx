"use client";

import { useModal } from "@/store/features/modal/hooks";
import AddItemGroupModal from "./AddItemGroupModal";
import { ItemGroupTable } from "./table/ItemGroupTable";
import { useItemGroup } from "@/hooks/useItemGroup";
import { Button } from "@/components/ui/Button";
import { useEffect, useState } from "react";

export default function ItemGroupPage() {

  const { activeModal, closeModal, openModal } = useModal();
  const { addItemGroup, getItemGroup } = useItemGroup();

  const handleAdd = async (data: { groupName: string, subGroupId?:number ; }) => {

    //console.log(data, "data");
    await addItemGroup(data);
    fetchItemGroup();
    closeModal();
  };

  const [ItemGroup, setItemGroup] = useState<any>([]);
  const fetchItemGroup = async () => {
    try {
        const data = await getItemGroup();
        //console.log(data, "ItemGroupResponse");
        setItemGroup(data || []);
    } catch (error) {
      setItemGroup([]);
    }
  };
  
  useEffect(() => {
    fetchItemGroup();
  }, []);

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
    
      <ItemGroupTable itemGroup={ItemGroup} />

      {/* Test table */}
      {/* <TestTable  /> */}
      
    </>
  );
}
