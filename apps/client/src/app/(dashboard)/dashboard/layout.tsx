import type { Metadata } from "next";

import {
  SidebarProvider,
  SidebarTrigger,
} from "@/common/components/ui/sidebar";
import { DashboardSidebar } from "@/common/components/dashboard/sidebar";

export const metadata: Metadata = {
  title: "Dashboard Page",
  description: "Dashboard page visible only after logging in",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section>
      <SidebarProvider>
        <DashboardSidebar />
        <div className="w-full min-h-full mt-2 p-2">
          <SidebarTrigger />
          {children}
        </div>
      </SidebarProvider>
    </section>
  );
}
