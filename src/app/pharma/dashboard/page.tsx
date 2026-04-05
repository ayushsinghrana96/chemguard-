"use client"

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { PharmaSidebar } from "@/components/pharma/pharma-sidebar"
import { PharmaTopBar } from "@/components/pharma/pharma-top-bar"
import { PharmaKpiCards } from "@/components/pharma/pharma-kpi-cards"
import { PharmaDashboardCharts } from "@/components/pharma/pharma-dashboard-charts"
import { PharmaQuickActions } from "@/components/pharma/pharma-quick-actions"
/**
 * Pharma Lab Dashboard - Overview for research and inventory managers.
 */
export default function PharmaDashboard() {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#0a0f18]">
        <PharmaSidebar />
        <SidebarInset className="flex flex-col flex-1 overflow-y-auto bg-transparent">
          <PharmaTopBar />
          <main className="flex-1 p-6 space-y-5">
            <header>
              <h1 className="text-2xl font-headline font-bold text-white tracking-tight">Dashboard</h1>
            </header>

            {/* Row 1: KPI Cards (4 columns) */}
            <PharmaKpiCards />

            {/* Row 2: Charts */}
            <div className="pb-8">
              <PharmaDashboardCharts />
            </div>

            {/* Row 3: Quick Actions (full width) */}
            <PharmaQuickActions />
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
