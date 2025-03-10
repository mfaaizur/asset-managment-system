"use client";

import { useModal } from "@/store/features/modal/hooks";
import AddItemModal from "./AddItemModel";
import { ItemTable } from "./table/ItemTable";
import { useItem } from "@/hooks/useItem";
import { Button } from "@/components/ui/Button";
import { useEffect, useState } from "react";

export default function ItemPage() {

  const { activeModal, closeModal, openModal } = useModal();
  const { addItem, getItem } = useItem();

  const handleAdd = async (data: { itemName: string, itemGroupId:number ; }) => {

    //console.log(data, "Itemgroup data");
    await addItem(data);
    fetchItem();
    closeModal();
  };

  const [Items, setItems] = useState<any>([]);
  
  const fetchItem = async () => {
    try {
       const data = await getItem();
       //console.log(data, "ItemResponse");
       setItems(data || []);
    } catch (error) {
      setItems([]);
    }
  };

  useEffect(() => {
    fetchItem();
  }, []);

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
    
      <ItemTable items={Items} />
    </>
  );
}
