import { ColumnDef } from "@tanstack/react-table";

export const createDepartmentColumns = (): ColumnDef<any>[] => [
  {
    accessorKey: "departmentId",
    header: "ID",
  },
  {
    accessorKey: "departmentName",
    header: "Department Name",
  },
];
