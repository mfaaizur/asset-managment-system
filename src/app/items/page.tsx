"use client";

import { useModal } from "@/store/features/modal/hooks";
import AddItemModal from "./AddItemModel";
import { ItemTable } from "./table/ItemTable";
import { useItem } from "@/hooks/useItem";
import { Button } from "@/components/ui/Button";

export default function ItemGroupPage() {

  const { activeModal, closeModal, openModal } = useModal();
  const { addItem } = useItem();

  const handleAdd = async (data: { itemName: string, itemGroupId:number ; }) => {

    //console.log(data, "data");
    await addItem(data);
    closeModal();
  };

  return (
    <>
       <Button onClick={() => openModal("addItem")} className="m-1 mb-2">
       Add Item
      </Button>

      <AddItemModal
        open={activeModal === "addItem"}
        onClose={closeModal}
        onSubmit={handleAdd}
      />
    
      <ItemTable  />
    </>
  );
}
