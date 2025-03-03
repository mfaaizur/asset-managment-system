import { Users, Building, Files, File, HandCoinsIcon, ShoppingBagIcon } from "lucide-react";

export const menus = [
  {
    id: "employees",
    icon: Users ,
    label: "Emlpoyees",
    path: "/employees",
  },
  {
    id: "departments",
    icon: Building,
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

  },
  {
    id: "activeAssets",
    icon: HandCoinsIcon,
    label: "Active Assets",
    path: "/assets/activeassets",

  },
  {
    id: "allAssets",
    icon: ShoppingBagIcon,
    label: "All Assets",
    path: "/assets/allassets",

  }
  
];


export const getMenuById = (id: string) => {
  return menus.find((menu) => menu.id === id);
};
