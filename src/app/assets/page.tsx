"use client";

import { Button } from "@/components/ui/Button";
import { useModal } from "@/store/features/modal/hooks";
import AssignAssetModal from "./AssignAssetModal";
import { AssetTable } from "./table/AssetTable";
import { useAsset } from "@/hooks/useAsset";
import { useEffect, useState } from "react";

export default function ActiveAssetPage() {

  const { activeModal, closeModal, openModal } = useModal();
  const { assignAsset, getActiveAsset } = useAsset();

  const handleAdd = async (data: { employeeId: number, itemId: number ; }) => {

    //console.log(data, "Assigndata");
    await assignAsset(data);
    fetchActiveAsssets();
    closeModal();
  };

  const [ActiveAssets, setActiveAssets] = useState<any>([]);
  const [NoDataMessage, setNoDataMessage] = useState<string>("");
  
  const fetchActiveAsssets = async () => {
    try {
        const data = await getActiveAsset();
        if (!data?.length) {
            setNoDataMessage("No active assets found.");
        }
        //console.log(data, "ActiveAssetresponse");
        
        setActiveAssets(data || []);
        } catch (error) {
          setActiveAssets([]);
        }
  }
  
  useEffect(() => {
    fetchActiveAsssets();
  }, []);

  return (
    <>
       <Button onClick={() => openModal("assignAsset")} className="m-1 mb-2">
       Allocate Asset
      </Button>

      <AssignAssetModal
        open={activeModal === "assignAsset"}
        onClose={closeModal}
        onSubmit={handleAdd}
      />
    
      <AssetTable activeAssets={ActiveAssets} noDataMessage={NoDataMessage} fetchActiveAsssets={fetchActiveAsssets}  />
    </>
  );
}
