import { DataTable } from "./ItemGroupDatatable";
import { itemGroupcolumns } from "./ItemGroupColumn";
import { useEffect, useState } from "react";
import { useItemGroup } from "@/hooks/useItemGroup";

export const ItemGroupTable = ({itemGroup}: {itemGroup: any}) => {

  // const columns = createItemGroupColumns();

  // const [ItemGroup, setItemGroup] = useState<any>([]);
  // const { getItemGroup } = useItemGroup();

  // const fetchItemGroup = async () => {
  //   try {
  //      const data = await getItemGroup();
  //      console.log(data, "ItemGroupResponse");
  //      setItemGroup(data || []);
  //   } catch (error) {
  //     setItemGroup([]);
  //   }
  // };

  // useEffect(() => {
  //   fetchItemGroup();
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
        columns={itemGroupcolumns}
        data={itemGroup}
        onBatchUpdate={handleBatchUpdate}
        searchableColumns={['groupName']} 
      />
    </>
  );
};
