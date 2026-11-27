"use client"

import * as React from "react"
import {
  Hospital,
  Mail,
  ShoppingCart,
} from "lucide-react"
import { Link } from "react-router-dom"
import { Logo } from "@/components/logo"

import { NavMain } from "@/components/nav-main"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  navGroups: [
    {
      label: "Shop",
      items: [
        {
          title: "Personal Care",
          url: "/shop/wellness-products",
          icon: ShoppingCart,
        },
        {
          title: "Hospitals",
          url: "/shop/hospital-services",
          icon: Hospital,
        },
        {
          title: "Contact",
          url: "/landing#contact",
          icon: Mail,
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to="/landing">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg text-primary-foreground">
                  <Logo size={28} />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">Prodigy</span>
                  <span className="truncate text-xs">Personal & Hospital Care</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {data.navGroups.map((group) => (
          <NavMain
            key={group.label}
            label={group.label}
            items={group.items}
            defaultOpen
          />
        ))}
      </SidebarContent>
    </Sidebar>
  )
}
