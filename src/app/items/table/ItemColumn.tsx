import { ColumnDef } from "@tanstack/react-table";

export const createItemColumns = (): ColumnDef<any>[] => [
  {
    accessorKey: "itemId",
    header: "ID",
  },
  {
    accessorKey: "itemName",
    header: "Item Name",
  },
  {
    accessorKey: "itemGroupName",
    header: "Item Group",
  },
  
];
