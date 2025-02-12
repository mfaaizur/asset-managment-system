import { Users ,FilterIcon} from "lucide-react";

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

  }
];

export const getMenuById = (id: string) => {
  return menus.find((menu) => menu.id === id);
};
