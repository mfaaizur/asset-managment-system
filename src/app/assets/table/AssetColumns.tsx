import { ColumnDef } from "@tanstack/react-table";

export const createAssetColumns = (): ColumnDef<any>[] => [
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
    const date = new Date(row.getValue("assignedDate"))
    const formattedDate = date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
    })
      return <div className="text-right font-medium">{formattedDate}</div>;
    },
  },

//   {
//     accessorKey: "assignedDate",
//     header: "Assigned Date",
//   },

];
