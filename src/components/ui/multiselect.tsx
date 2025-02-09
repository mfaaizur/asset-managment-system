import React, { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "./scrollArea";

// Define proper TypeScript props if you're using TypeScript
const MultiSelectCheckbox = ({ 
  options, // Array of {value: string, label: string}
  selectedValues,  // Array of selected values
  onSelectionChange, // Callback function when selection changes
  placeholder
}:any) => {
  const [searchQuery, setSearchQuery] = useState("");
  // Filter options based on search query
  const filteredOptions = options.filter((option: { label: string; }) =>
    option.label?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectAll = () => {
    if (selectedValues.length === options.length) {
      onSelectionChange([]);
    } else {
      onSelectionChange(options.map((option: { value: any; }) => option.value));
    }
  };

  const handleItemToggle = (value: any) => {
    onSelectionChange(
      selectedValues.includes(value)
        ? selectedValues.filter((item: any) => item !== value)
        : [...selectedValues, value]
    );
  };

  return (
    <div className="w-64 max-w-sm">
      <Select>
        <SelectTrigger className="w-full">
          <SelectValue placeholder={`${selectedValues.length} ${placeholder}`} />
        </SelectTrigger>
        <SelectContent>
          <div className="p-2">
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="mb-2"
            />
            <div className="mb-2">
              <label className="flex items-center space-x-2">
                <Checkbox
                  checked={selectedValues.length === options.length}
                  onCheckedChange={handleSelectAll}
                />
                <span>Select All</span>
              </label>
            </div>
            <ScrollArea className="h-auto">
              {filteredOptions.map((option: { value: React.Key | null | undefined; label: string | number | bigint | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<React.AwaitedReactNode> | null | undefined; }) => (
                <div key={option.value} className="flex items-center space-x-2 p-1">
                  <Checkbox
                    checked={selectedValues.includes(option.value)}
                    onCheckedChange={() => handleItemToggle(option.value)}
                  />
                  <label>{option.label}</label>
                </div>
              ))}
            </ScrollArea>
          </div>
        </SelectContent>
      </Select>
    </div>
  );
};

export default MultiSelectCheckbox;