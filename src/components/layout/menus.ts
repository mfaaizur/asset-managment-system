import { Users ,FilterIcon, Files} from "lucide-react";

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
    id: "itemgroup",
    icon: Files,
    label: "Item Group",
    path: "/itemgroup",

  }
];

export const getMenuById = (id: string) => {
  return menus.find((menu) => menu.id === id);
};
