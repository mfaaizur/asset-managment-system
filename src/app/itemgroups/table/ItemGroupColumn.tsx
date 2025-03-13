"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/Button";
import { ChevronDown, ChevronUp } from "lucide-react";

export type itemGroup = {
  itemGroupId: number,
  groupName : string,
  subGroups: subGroup[]
}

export type subGroup = {
  itemGroupId: number,
  groupName : string,
  subGroups: subGroup[]
}

// Columns for the main table
export const itemGroupcolumns: ColumnDef<itemGroup>[] = [
  {
    accessorKey: "itemGroupId",
    header: "ID",
  },
  {
    accessorKey: "groupName",
    header: "Group Name",
  },
  {
    id: "expander",
    header: () => null,
    cell: ({ row }) => (

      (row.original as any).subGroups?.length > 0 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => row.toggleExpanded()}
          aria-label={row.getIsExpanded() ? "Collapse row" : "Expand row"}
        >
          {row.getIsExpanded() ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </Button>
      )

    ),
  },
];

// Columns for the nested subgroup table
export const subGroupColumns: ColumnDef<subGroup>[] = [
  {
    accessorKey: "itemGroupId",
    header: "ID",
  },
  {
    accessorKey: "groupName",
    header: "Group Name",
  },
];