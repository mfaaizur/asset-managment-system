import { DataTable } from "@/components/ui/datatable";
import { createItemColumns } from "./ItemColumn";
import { useEffect, useState } from "react";
import { useItem } from "@/hooks/useItem";

export const ItemTable = ({items}: {items: any}) => {

  const columns = createItemColumns();

  // const [Items, setItems] = useState<any>([]);
  // const { getItem } = useItem();

  // const fetchItem = async () => {
  //   try {
  //      const data = await getItem();
  //      console.log(data, "ItemResponse");
  //      setItems(data || []);
  //   } catch (error) {
  //     setItems([]);
  //   }
  // };

  // useEffect(() => {
  //   fetchItem();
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
        data={items}
        onBatchUpdate={handleBatchUpdate}
        searchableColumns={['itemName','itemGroupName','itemCode']} 
      />
    </>
  );
};
