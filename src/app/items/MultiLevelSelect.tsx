"use client"
 
import * as React from "react"
 
 
 
import { cn } from "@/lib/utils"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
 
// Define the type for menu items with potential subgroups
interface MenuItem {
  label: string;
  value: string;
  subItems?: MenuItem[];
}
 
// Advanced Select component with subgroup support
interface AdvancedSelectProps {
  items: MenuItem[];
  placeholder?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}
 
export const AdvancedSelect: React.FC<AdvancedSelectProps> = ({
  items,
  placeholder = "Select an option",
  onValueChange,
  className
}) => {
  const renderMenuItems = (menuItems: MenuItem[]) => {
    return menuItems.map((item) => {
      if (item.subItems && item.subItems.length > 0) {
        return (
          <SelectGroup key={item.label}>
            <SelectLabel>{item.label}</SelectLabel>
            {item.subItems.map((subItem) => (
              <SelectItem key={subItem.value} value={subItem.value}>
                {subItem.label}
              </SelectItem>
            ))}
            <SelectSeparator />
          </SelectGroup>
        )
      }
     
     
      return (
        <SelectItem key={item.value} value={item.value}>
          {item.label}
        </SelectItem>
      )
    })
  }
 
  return (
    <Select onValueChange={onValueChange}>
      <SelectTrigger className={cn("w-[460px]", className)}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {renderMenuItems(items)}
      </SelectContent>
    </Select>
  )
}