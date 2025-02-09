import { Users ,FilterIcon} from "lucide-react";

export const menus = [
  {
    id: "employees",
    icon: Users ,
    label: "Emlpoyees",
    path: "/employees",
  },
];

export const getMenuById = (id: string) => {
  return menus.find((menu) => menu.id === id);
};
