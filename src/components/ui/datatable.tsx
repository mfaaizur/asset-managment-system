import React, { useMemo, useState } from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getExpandedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/Button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  ChevronRightCircle,
} from "lucide-react";
import Spinner from "../common/spinner";

interface EditableColumnConfig {
  type: "select" | "text" | "number";
  options?: { label: string; value: any }[];
}

interface EditConfig {
  [key: string]: EditableColumnConfig;
}

interface DataTableProps<TData, TValue> {
  isLoading?: boolean;
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  initialPageSize?: number;
  editConfig?: any;
  onBatchUpdate?: (updatedRows: TData[]) => Promise<void>;
  searchableColumns?: string[];
  noDataMessage?:string
}

export function DataTable<TData, TValue>({
  isLoading,
  columns,
  data = [],
  initialPageSize = 10,
  editConfig = {},
  onBatchUpdate,
  searchableColumns = [],
  noDataMessage="No data available."
}: DataTableProps<TData, TValue>) {
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [isUpdating, setIsUpdating] = useState(false);
  const [editedFields, setEditedFields] = useState<any>({});
  const [searchTerm, setSearchTerm] = useState("");

  // Filter data based on search term and searchable columns
  const filteredData = useMemo(() => {
    if (!searchTerm || searchableColumns.length === 0) return data;

    const lowerSearch = searchTerm.toLowerCase();
    return data.filter((row) => {
      return searchableColumns.some((columnId) => {
        const value = (row as any)[columnId];
        return String(value).toLowerCase().includes(lowerSearch);
      });
    });
  }, [data, searchTerm, searchableColumns]);

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    initialState: {
      pagination: {
        pageSize,
      },
    },
    manualPagination: false,
  });

  const handleFieldChange = (
    rowId: string | number,
    field: string,
    value: any
  ) => {
    setEditedFields((prev: { [x: string]: any }) => ({
      ...prev,
      [rowId]: {
        ...(prev[rowId] || {}),
        [field]: value,
      },
    }));
  };

  const handleBatchSave = async () => {
    if (!onBatchUpdate || Object.keys(editedFields).length === 0) return;

    setIsUpdating(true);

    try {
      // Get all selected rows
      const selectedRows = table.getSelectedRowModel().rows;

      // Create array of updated rows by merging original data with edits
      const updatedRows = selectedRows.map((row) => {
        const rowId = (row.original as any).id;
        const editedData = editedFields[rowId] || {};
        return {
          ...row.original,
          ...editedData,
        };
      });

      await onBatchUpdate(updatedRows);

      // Clear edits after successful update
      setEditedFields({});
      // Clear selection
      table.toggleAllRowsSelected(false);
    } catch (error) {
      console.error("Failed to update rows:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  const renderEditableCell = (cell: any, row: any) => {
    const columnKey = cell.column.id;
    const config = editConfig[columnKey];
    const rowId = row.original.id;
    const currentValue =
      editedFields[rowId]?.[columnKey] !== undefined
        ? editedFields[rowId][columnKey]
        : cell.getValue();

    if (!config || !row.getIsSelected()) {
      return flexRender(cell.column.columnDef.cell, cell.getContext());
    }

    switch (config.type) {
      case "select":
        return (
          <Select
            value={currentValue?.toString()}
            onValueChange={(value) =>
              handleFieldChange(
                rowId,
                columnKey,
                value === "true" ? true : value === "false" ? false : value
              )
            }
          >
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {config.options?.map((option: any) => (
                <SelectItem key={option.value} value={option.value.toString()}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case "text":
      case "number":
        return (
          <Input
            type={config.type}
            value={currentValue}
            onChange={(e) =>
              handleFieldChange(
                rowId,
                columnKey,
                config.type === "number"
                  ? Number(e.target.value)
                  : e.target.value
              )
            }
            className="w-36"
          />
        );

      default:
        return flexRender(cell.column.columnDef.cell, cell.getContext());
    }
  };

  const hasSelectedRows = table.getSelectedRowModel().rows.length > 0;
  const hasEdits = Object.keys(editedFields).length > 0;

  return (
    <>
      {searchableColumns.length > 0 && (
        <div className="py-4 flex items-end justify-end mt-[-64px]">
          <Input
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
        </div>
      )}
      <div className="border rounded-lg overflow-auto">
        {isLoading ? (
          <Spinner label="Fetching data..." />
        ) : (
          <>
            <Table>
              <TableHeader className="bg-gray-50 dark:bg-gray-700">
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead
                        key={header.id}
                        onClick={
                          header.column.getCanSort()
                            ? header.column.getToggleSortingHandler()
                            : undefined
                        }
                        className={`cursor-pointer select-none ${
                          header.column.getCanSort()
                            ? "hover:bg-gray-200 dark:hover:bg-gray-800"
                            : ""
                        }`}
                      >
                        <div className="flex items-center">
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                          {header.column.getIsSorted() ? (
                            header.column.getIsSorted() === "asc" ? (
                              <ChevronUp className="ml-2 h-4 w-4" />
                            ) : (
                              <ChevronDown className="ml-2 h-4 w-4" />
                            )
                          ) : null}
                        </div>
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <React.Fragment key={row.id}>
                      <TableRow>
                        {row.getVisibleCells().map((cell) => (
                          <TableCell key={cell.id} className="relative">
                            <div className="flex items-center space-x-2">
                              {cell.column.id === "groupName" &&
                                (row.original as any).subGroups?.length > 0 && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => row.toggleExpanded()}
                                  >
                                    {row.getIsExpanded() ? (
                                      <ChevronDown className="h-4 w-4" />
                                    ) : (
                                      <ChevronRight className="h-4 w-4" />
                                    )}
                                  </Button>
                                )}
                              {renderEditableCell(cell, row)}
                            </div>
                          </TableCell>
                        ))}
                      </TableRow>
                      {row.getIsExpanded() &&
                        (row.original as any).subGroups?.length > 0 && (
                          <TableRow>
                            <TableCell colSpan={columns.length}>
                              <div className="pl-8">
                                <div className="font-medium text-sm mb-2">
                                  Sub Categories
                                </div>
                                {(row.original as any).subGroups.map(
                                  (subGroup: any) => (
                                    <div
                                      key={subGroup.itemGroupId}
                                      className="text-sm"
                                    >
                                      {/* <span className="text-gray-500 dark:text-gray-400">
                                        ID: test{subGroup.itemGroupId},{" "}
                                      </span> */}
                                      <span className="text-gray-900 dark:text-gray-100">
                                        Name: {subGroup.groupName}
                                      </span>
                                    </div>
                                  )
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        )}
                    </React.Fragment>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      {noDataMessage}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            {/* Footer with Pagination and Save Button */}
            <div className="flex items-center justify-between px-4 py-2 bg-gray-50 dark:bg-gray-700 border-t">
              <div className="flex items-center space-x-4">
                {/* Pagination Controls */}
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-foreground dark:text-foreground-dark">
                    Rows per page
                  </span>
                  <Select
                    value={pageSize.toString()}
                    onValueChange={(value) => {
                      const newPageSize = Number(value);
                      setPageSize(newPageSize);
                      table.setPageSize(newPageSize);
                    }}
                  >
                    <SelectTrigger className="h-8 w-[70px]">
                      <SelectValue placeholder={pageSize.toString()} />
                    </SelectTrigger>
                    <SelectContent>
                      {[5, 10, 20, 30, 40, 50].map((size) => (
                        <SelectItem key={size} value={size.toString()}>
                          {size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <span className="text-sm text-foreground dark:text-foreground-dark ml-4">
                    Page {table.getState().pagination.pageIndex + 1} of{" "}
                    {table.getPageCount()}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Save Button */}
              {(hasSelectedRows || hasEdits) && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-foreground dark:text-foreground-dark">
                    {table.getSelectedRowModel().rows.length} rows selected
                  </span>
                  <Button
                    onClick={handleBatchSave}
                    disabled={isUpdating || !hasEdits || !hasSelectedRows}
                  >
                    {isUpdating ? <Spinner /> : null}
                    Save Changes
                  </Button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
}
