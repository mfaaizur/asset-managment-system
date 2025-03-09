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
    accessorKey: "itemCode",
    header: "Item Code",
  },
  {
    accessorKey: "qrCode",
    header: "QR Code",
    cell: ({ row }) => ( 
      <img src={process.env.NEXT_PUBLIC_QR_URL + row.original.qrCode} alt={row.original.itemName} className="w-11 h-11 rounded-md object-cover" />
    ),
  },
  {
    accessorKey: "itemGroupName",
    header: "Item Group",
  },
  
];
