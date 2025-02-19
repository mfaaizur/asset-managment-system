import { DataTable } from "@/components/ui/datatable";
import { createItemColumns } from "./ItemColumn";
import { useEffect, useState } from "react";
import { useItem } from "@/hooks/useItem";

export const ItemTable = () => {

  const columns = createItemColumns();

  const [Items, setItems] = useState<any>([]);

  const { getItem } = useItem();

  useEffect(() => {
    const fetchItem = async () => {
      try {
         const data = await getItem();
         console.log(data, "ItemResponse");
         setItems(data || []);
      } catch (error) {
        setItems([]);
      }
    };

    fetchItem();
  }, []);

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
        data={Items}
        onBatchUpdate={handleBatchUpdate}
        searchableColumns={['itemName','itemGroupName']} 
      />
    </>
  );
};
