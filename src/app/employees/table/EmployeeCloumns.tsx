import { ColumnDef } from "@tanstack/react-table";

export const createLocationColumns = (): ColumnDef<any>[] => [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "name",
    header: "Name",
  },
];
