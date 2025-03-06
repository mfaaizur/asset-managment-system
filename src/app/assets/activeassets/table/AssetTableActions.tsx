import { Button } from "@/components/ui/Button";
import { useAsset } from "@/hooks/useAsset";
import React from "react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog";
  
const AssetTableActions = ({ row, fetchActiveAsssets }: any) => {
  const { returnAsset } = useAsset();

  const handleDeallocate = async () => {

    //console.log(`Action triggered for item with AssetID: ${row.assetId}` );
    await returnAsset(parseInt(`${row.assetId}`));

    fetchActiveAsssets();
  };

  return (

    // <Button variant="destructive" onClick={handleDeallocate}>
    //   Deallocate
    // </Button>

    <AlertDialog>
    <AlertDialogTrigger asChild>
    <Button variant="destructive" size="sm">
    Deallocate
    </Button>
    </AlertDialogTrigger>
    <AlertDialogContent>
    <AlertDialogHeader>
        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
        <AlertDialogDescription>
        This action will be Deallocate the asset.
        
        </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction onClick={handleDeallocate}>
        Deallocate
        </AlertDialogAction>
    </AlertDialogFooter>
    </AlertDialogContent>
    </AlertDialog>


  );
};

export default AssetTableActions;

