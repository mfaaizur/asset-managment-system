import { Users, FilterIcon, Files, File} from "lucide-react";

export const menus = [
  {
    id: "employees",
    icon: Users ,
    label: "Emlpoyees",
    path: "/employees",
  },
  {
    id: "departments",
    icon: FilterIcon,
    label: "Departments",
    path: "/departments",

  },
  {
    id: "itemgroups",
    icon: Files,
    label: "Item Groups",
    path: "/itemgroups",

  },
  {
    id: "items",
    icon: File,
    label: "Items",
    path: "/items",

  }
];

export const getMenuById = (id: string) => {
  return menus.find((menu) => menu.id === id);
};
