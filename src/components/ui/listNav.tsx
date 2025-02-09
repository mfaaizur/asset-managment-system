import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { ScrollArea } from "./scrollArea";

interface ListNavProps<T> {
  data: T[];
  searchKey: keyof T;
  renderItem: (item: T, isActive: any) => React.ReactNode;
  onItemSelect: (item: T) => void;
  activeItem: T | null | undefined;
  placeholder?: string;
}

const ListNav = <T extends { [key: string]: any }>({
  data,
  searchKey,
  renderItem,
  onItemSelect,
  activeItem,
  placeholder = "Search...",
}: ListNavProps<T>) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = data.filter((item) =>
    item[searchKey].toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-72 border rounded-lg flex flex-col h-[600px] overflow-auto dark:border-gray-700">
      <div className="p-4 border-b dark:border-gray-700">
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500 dark:text-gray-400" />
          <Input
            placeholder={placeholder}
            className="pl-8 dark:bg-gray-800 dark:text-gray-300"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <ScrollArea>
        <div className="overflow-auto flex-1">
          {filteredData.length > 0 ? (
            filteredData.map((item) => {
              const isActive =
                activeItem && item[searchKey] === activeItem[searchKey];
              return (
                <button
                  key={item[searchKey]}
                  onClick={() => onItemSelect(item)}
                  className={`w-full text-left px-4 py-2 ${
                    isActive
                      ? "bg-primary text-primary-foreground dark:bg-primary-dark dark:text-primary-foreground-dark"
                      : "hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-300"
                  }`}
                >
                  {renderItem(item, isActive)}
                </button>
              );
            })
          ) : (
            <div className="p-4 text-center text-gray-500 dark:text-gray-400">
              Not found...
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};

export default ListNav;
