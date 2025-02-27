import { Button } from "@/components/ui/Button";
import { useAsset } from "@/hooks/useAsset";
import React from "react";

const AssetTableActions = ({ row, refreshTable }: any) => {
  const { returnAsset } = useAsset();

  const handleDeallocate = async () => {

    //console.log(`Action triggered for item with AssetID: ${row.assetId}` );
    await returnAsset(parseInt(`${row.assetId}`));

    refreshTable();
  };

  return (
    <Button variant="destructive" onClick={handleDeallocate}>
      Deallocate
    </Button>
  );
};

export default AssetTableActions;

