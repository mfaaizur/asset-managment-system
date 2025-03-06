"use client";

import React, { useState } from "react";
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/Button";
import { ChevronDown, ChevronRight, Check } from "lucide-react";

// Define types for hierarchical data
interface Item {
  value: string;
  label: string;
}

interface Subcategory {
  value: string;
  label: string;
  items: Item[];
}

interface Category {
  value: string;
  label: string;
  subcategories: Subcategory[];
}

interface MultiLevelSelectProps {
  data: Category[];
  onValueChange: (value: string) => void;
  placeholder?: string;
  defaultValue?: string;
}

export function MultiLevelSelect({
  data,
  onValueChange,
  placeholder = "Select an option...",
  defaultValue = "",
}: MultiLevelSelectProps) {
  const [open, setOpen] = useState(false);
  const [level, setLevel] = useState<"categories" | "subcategories" | "items">("categories");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<Subcategory | null>(null);
  const [selectedValue, setSelectedValue] = useState<string>(defaultValue);

  // Compute the display label based on the selected value
  const getDisplayLabel = () => {
    if (!selectedValue) return placeholder;
    for (const category of data) {
      for (const subcategory of category.subcategories) {
        const item = subcategory.items.find((i) => i.value === selectedValue);
        if (item) {
          return `${category.label} > ${subcategory.label} > ${item.label}`;
        }
      }
    }
    return placeholder;
  };

  // Navigation handlers
  const handleCategoryClick = (category: Category) => {
    setSelectedCategory(category);
    setLevel("subcategories");
  };

  const handleSubcategoryClick = (subcategory: Subcategory) => {
    setSelectedSubcategory(subcategory);
    setLevel("items");
  };

  const handleItemClick = (item: Item) => {
    setSelectedValue(item.value);
    onValueChange(item.value);
    setOpen(false);
    setLevel("categories");
    setSelectedCategory(null);
    setSelectedSubcategory(null);
  };

  const handleBack = () => {
    if (level === "items") {
      setLevel("subcategories");
      setSelectedSubcategory(null);
    } else if (level === "subcategories") {
      setLevel("categories");
      setSelectedCategory(null);
    }
  };

  // Render the current level's content
  const renderContent = () => {
    switch (level) {
      case "categories":
        return (
          <CommandGroup heading="Categories">
            {data.map((category) => (
              <CommandItem
                key={category.value}
                onSelect={() => handleCategoryClick(category)}
                className="flex justify-between items-center cursor-pointer"
              >
                {category.label}
                <ChevronRight className="h-4 w-4" />
              </CommandItem>
            ))}
          </CommandGroup>
        );
      case "subcategories":
        if (!selectedCategory) return null;
        return (
          <CommandGroup heading={selectedCategory.label}>
            {selectedCategory.subcategories.map((subcategory) => (
              <CommandItem
                key={subcategory.value}
                onSelect={() => handleSubcategoryClick(subcategory)}
                className="flex justify-between items-center cursor-pointer"
              >
                {subcategory.label}
                <ChevronRight className="h-4 w-4" />
              </CommandItem>
            ))}
          </CommandGroup>
        );
      case "items":
        if (!selectedSubcategory) return null;
        return (
          <CommandGroup heading={selectedSubcategory.label}>
            {selectedSubcategory.items.map((item) => (
              <CommandItem
                key={item.value}
                onSelect={() => handleItemClick(item)}
                className="flex justify-between items-center cursor-pointer"
              >
                {item.label}
                {selectedValue === item.value && <Check className="h-4 w-4" />}
              </CommandItem>
            ))}
          </CommandGroup>
        );
      default:
        return null;
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[300px] justify-between"
        >
          {getDisplayLabel()}
          <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0">
        <Command>
          {level !== "categories" && (
            <CommandItem
              onSelect={handleBack}
              className="cursor-pointer text-sm text-muted-foreground"
            >
              Back
            </CommandItem>
          )}
          <CommandList>{renderContent()}</CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}