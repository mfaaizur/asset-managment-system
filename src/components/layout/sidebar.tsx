"use client"

import { useState } from "react"
import Image from 'next/image'

import tdsLogo from '@/images/tds-logo.png'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faSun, faMoon } from '@fortawesome/free-solid-svg-icons'
import SwitchButton from "../common/switch-button"
import { usePathname, useRouter } from 'next/navigation'
import { menus } from "./menus"
import { useClientTheme } from './useClientTheme'
import Link from "next/link"
import { Button } from "../ui/Button"
import { eraseCookie } from "@/lib/cookieManger"
import { useAuth } from "@/hooks/useAuth"

export default function AppSidebar() {
  const pathname = usePathname();
  const { setTheme, theme } = useClientTheme()
  const { logout } = useAuth()

  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({
    [pathname?.split("/")?.[1]]: true
  });
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const router = useRouter();
  return (
    <>
      <button 
        data-drawer-target="logo-sidebar" 
        data-drawer-backdrop="true"
        aria-controls="logo-sidebar" 
        type="button" 
        className="inline-flex items-center p-2 mt-2 ms-3 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
        onClick={() => setDrawerOpen(true)}
      >
        <span className="sr-only">Open sidebar</span>
        <FontAwesomeIcon icon={faBars} size="lg"/>
      </button>
      <aside 
        id="logo-sidebar" 
        className={`fixed top-0 left-0 z-40 w-64 h-screen transition-transform ${isDrawerOpen ? '' : '-translate-x-full'} sm:translate-x-0`} 
        aria-label="Sidebar"
      >
        <div className="h-full px-3 py-4 overflow-y-auto bg-gray-50 dark:bg-gray-800 flex flex-col">
          <a href="/" className="flex items-center ps-2.5 mb-5">
            <Image
              src={tdsLogo}
              alt="TDS Logo"
              height={40}
            />
          </a>
          <ul className="space-y-2 font-medium flex-grow">
            {menus.map(menu => (
              <li key={menu.id}>
                  <a href={menu.path} className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
                    <menu.icon className="" />
                    <span className="ms-3">{menu.label}</span>
                  </a>
            
              </li>
            ))}
          </ul>
          <SwitchButton items={[
            { 
              key: "light", 
              onClick: () => setTheme("light"), 
              component: <FontAwesomeIcon icon={faSun} />,
              active: theme === "light"
            },
            { 
              key: "dark", 
              onClick: () => setTheme("dark"), 
              component: <FontAwesomeIcon icon={faMoon} />,
              active: theme === "dark"
            }
          ]}/>
          <Button onClick={()=>{
           logout()
          }
            
          } className="my-2">Logout</Button>
        </div>
      </aside>
      <div 
        className={`bg-gray-900/50 dark:bg-gray-900/80 fixed ${isDrawerOpen ? 'inset-0' : ''} z-30"`}
        onClick={() => setDrawerOpen(false)}
      ></div>
    </>
  )
}