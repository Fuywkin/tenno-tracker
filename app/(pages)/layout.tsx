"use client";

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import React from "react";
import Header from "../components/header";
import { AppSidebar } from "../components/sidebar";
import { DataProvider } from "../provider/data-provider";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <DataProvider>
        <SidebarInset className="min-w-0 bg-background">
          <Header />
          <main className="min-w-0 flex-1 p-4 sm:p-5 lg:p-6">{children}</main>
        </SidebarInset>
      </DataProvider>
    </SidebarProvider>
  );
};

export default Layout;
