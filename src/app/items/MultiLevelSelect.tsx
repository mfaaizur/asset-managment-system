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

interface ItemGroups {
  itemGroupId: number; 
  groupName: string;
  subGroups?: ItemGroups[];
}
 
// Advanced Select component with subgroup support
interface AdvancedSelectProps {
  items: ItemGroups[];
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
  const renderMenuItems = (menuItems: ItemGroups[]) => {
    return menuItems.map((item) => {
      if (item.subGroups && item.subGroups.length > 0) {
        return (
          <SelectGroup key={item.itemGroupId}>
            <SelectLabel>{item.groupName}</SelectLabel>
            {item.subGroups.map((subGroups) => (
              <SelectItem key={subGroups.itemGroupId} value={subGroups.itemGroupId.toString()}>
                {subGroups.groupName}
              </SelectItem>
            ))}
            <SelectSeparator />
          </SelectGroup>
        )
      }
     
     
      return (
        <SelectItem key={item.itemGroupId} value={item.itemGroupId.toString()}>
          {item.groupName}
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