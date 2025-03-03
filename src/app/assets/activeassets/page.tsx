"use client";

import { Button } from "@/components/ui/Button";
import { useModal } from "@/store/features/modal/hooks";
import AssignAssetModal from "./AssignAssetModal";
import { AssetTable } from "./table/AssetTable";
import { useAsset } from "@/hooks/useAsset";

export default function ActiveAssetPage() {

  const { activeModal, closeModal, openModal } = useModal();
  const { assignAsset } = useAsset();

  const handleAdd = async (data: { employeeId: number, itemId: number ; }) => {

    //console.log(data, "Assigndata");
    await assignAsset(data);
    
    closeModal();
  };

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
    
      <AssetTable  />
    </>
  );
}
