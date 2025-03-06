import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/Button";
import { number } from "zod";
import { DESTRUCTION } from "dns";
import AssetTableActions from "./AssetTableActions";

export const createAssetColumns = (
  fetchActiveAsssets: () => void
): ColumnDef<any>[] => [
  {
    accessorKey: "employeeName",
    header: "Employee Name",
  },
  {
    accessorKey: "itemName",
    header: "Item Name",
  },
  {
    accessorKey: "assignedDate",
    header: "Assigned Date",
    cell: ({ row }) => {
      const date = new Date(row.getValue("assignedDate"));
      const formattedDate = date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
      return <span>{formattedDate}</span>;
      //return <div className="text-right font-medium">{formattedDate}</div>;
    },
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (
      <AssetTableActions row={row.original} fetchActiveAsssets={fetchActiveAsssets} />
      //<Button onClick={() => alert(`Payment ID: ${row.original.assetId}`)}>Deallocate</Button>
    ),
  },
];


