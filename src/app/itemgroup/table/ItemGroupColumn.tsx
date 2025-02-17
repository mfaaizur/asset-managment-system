import { ColumnDef } from "@tanstack/react-table";

export const createItemGroupColumns = (): ColumnDef<any>[] => [
  {
    accessorKey: "itemGroupId",
    header: "ID",
  },
  {
    accessorKey: "groupName",
    header: "Group Name",
  },
];
