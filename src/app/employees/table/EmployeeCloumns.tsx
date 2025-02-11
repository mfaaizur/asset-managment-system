import { ColumnDef } from "@tanstack/react-table";

export const createEmployeeColumns = (): ColumnDef<any>[] => [
  {
    accessorKey: "employeeId",
    header: "ID",
  },
  {
    accessorKey: "name",
    header: "Name",
  },
];
