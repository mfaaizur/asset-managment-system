import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/Button";
import { number } from "zod";
import { DESTRUCTION } from "dns";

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
    accessorKey: "returnDate",
    header: "Return Date",
    cell: ({ row }) => {
      
      if (row.getValue("returnDate")) {
        const date = new Date(row.getValue("returnDate"));
        const formattedDate = date.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
     
        return <span>{formattedDate}</span>;
        //return <div className="text-right font-medium">{formattedDate}</div>;

      } else{
        return <span>-</span>;
      }
    },
  },
  
];


