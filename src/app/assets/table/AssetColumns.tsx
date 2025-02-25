import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/Button";

export const createAssetColumns = (refreshTable: () => void): ColumnDef<any>[] => [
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
      return <span>{formattedDate}</span>
     //return <div className="text-right font-medium">{formattedDate}</div>;
    }
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => (
    //   <Button onClick={() => alert(`Payment ID: ${row.original.employeeId}`)}>Deallocate</Button>
    <Button onClick={() => handleDeallocate(row.original, refreshTable)}>Deallocate</Button>
    ),
  },

];

function handleDeallocate(row:any, refreshTable:any) {
    console.log(`Action triggered for item with EmployeeID: ${row.employeeId}`);
    refreshTable();
    // Add your action logic here
  }