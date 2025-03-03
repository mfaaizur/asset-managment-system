import { DataTable } from "@/components/ui/datatable";
import { createAssetColumns } from "./AssetColumns";
import { useEffect, useState } from "react";
import { useAsset } from "@/hooks/useAsset";

export const AssetTable = () => {

  const [ActiveAsset, setActiveAsset] = useState<any>([]);
  const [NoDataMessage, setNoDataMessage] = useState<string>("");

  const { getActiveAsset } = useAsset();
  
  const refreshTable = async () => {
    try {
        const data = await getActiveAsset();
        if (!data?.length) {
            setNoDataMessage("No active assets found.");
        }
        //console.log(data, "ActiveAssetresponse");
        
        setActiveAsset(data || []);
        } catch (error) {
            setActiveAsset([]);
        }
  }

  const columns = createAssetColumns(refreshTable);

  useEffect(() => {
    
    // const fetchEmployeeAsset = async () => {
    //   try {
    //      const data = await getEmployeeAsset();
    //      //console.log(data, "EmployeeAssetresponse");
    //      setEmployeeAsset(data || []);
    //   } catch (error) {
    //     setEmployeeAsset([]);
    //   }
    // };

    refreshTable();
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
        data={ActiveAsset}
        onBatchUpdate={handleBatchUpdate}
        searchableColumns={['employeeName','itemName']} 
        noDataMessage={NoDataMessage}
      />
    </>
  );
};
