import { Button } from "@/components/ui/Button";
import { useItem } from "@/hooks/useItem";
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

const ItemTableActions = ({ row }: any) => {

  const { printItem } = useItem();

  const handlePrint = async () => {

    // console.log(`Action triggered for item with ItemID: ${row.itemId}` );

    await printItem({itemId: parseInt(`${row.itemId}`)});

  };

  return (

    // <Button variant="default" onClick={handlePrint}>
    //   Print
    // </Button>

    <AlertDialog>
    <AlertDialogTrigger asChild>
    <Button variant="default" size="sm">
    Print Code
    </Button>
    </AlertDialogTrigger>
    <AlertDialogContent>
    <AlertDialogHeader>
        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
        <AlertDialogDescription>
        This action will be Print the Item QR Code.
        
        </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction onClick={handlePrint}>
        Print
        </AlertDialogAction>
    </AlertDialogFooter>
    </AlertDialogContent>
    </AlertDialog>


  );
};

export default ItemTableActions;