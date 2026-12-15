"use client";

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import React from "react";
import Header from "../components/header";
import { AppSidebar } from "../components/sidebar";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="min-w-0 bg-background">
        <Header />
        <main className="min-w-0 flex-1 p-4 sm:p-5 lg:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default Layout;
