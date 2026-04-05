"use client"

import * as React from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { PharmaSidebar } from "@/components/pharma/pharma-sidebar"
import { PharmaTopBar } from "@/components/pharma/pharma-top-bar"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  ShieldCheck,
  FileText,
  Database,
  AlertTriangle,
  CheckCircle2,
  Clock,
  User,
  Loader2
} from "lucide-react"
import { cn } from "@/lib/utils"
import { toast } from "@/hooks/use-toast"
import { useLocalSync } from "@/hooks/useLocalSync"
import { MOCK_COMPLIANCE_LOGS } from "@/lib/mock-data"

/**
 * Compliance & Usage Page - Combined compliance logs and usage tracking.
 */
export default function ComplianceUsagePage() {
  const [searchQuery, setSearchQuery] = React.useState("")

  const [complianceLogs, setComplianceLogs] = useLocalSync("compliance_logs")
  const complianceLoading = false

  // Filter data based on search
  const filteredComplianceLogs = React.useMemo(() => {
    if (!complianceLogs) return []
    if (!searchQuery) return complianceLogs

    return complianceLogs.filter(log =>
      log.user?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.batchId?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.location?.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [complianceLogs, searchQuery])

  const handleSeedComplianceData = async () => {
    const demoLogs = [
      { id: "c_log_001", timestamp: new Date().toISOString(), user: "Amelia Reed", action: "Batch Verification", batchId: "AN-784-K", location: "Lab B-04", status: "Verified" },
      { id: "c_log_002", timestamp: new Date(Date.now() - 3600000).toISOString(), user: "Sarah Chen", action: "Inventory Update", batchId: "SA-099-H", location: "Reagent Room", status: "Verified" },
      { id: "c_log_003", timestamp: new Date(Date.now() - 7200000).toISOString(), user: "Kenjiro Tanaka", action: "Shipment Dispatched", batchId: "SU-901-F", location: "Dispatch Bay 2", status: "Warning" },
      { id: "c_log_004", timestamp: new Date(Date.now() - 10800000).toISOString(), user: "System Bot AI", action: "Unauthorized Access Alert", batchId: "--", location: "Hazardous Storage", status: "Violation" },
    ]

    setComplianceLogs(demoLogs)

    toast({ title: "Compliance Logs Synchronized", description: "Demo compliance events have been provisioned." })
  }

  const getComplianceStatusColor = (status: string) => {
    switch (status) {
      case "Verified":
      case "Passed": return "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
      case "Warning": return "bg-orange-500/20 text-orange-400 border-orange-500/40"
      case "Violation":
      case "Failed": return "bg-destructive/20 text-destructive border-destructive/40"
      default: return "bg-white/5 text-muted-foreground border-white/10"
    }
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#0a0f18]">
        <PharmaSidebar />
        <SidebarInset className="flex flex-col flex-1 overflow-y-auto bg-transparent relative">
          <div className="absolute inset-0 pointer-events-none opacity-5">
            <div className="h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
          </div>

          <PharmaTopBar />

          <main className="flex-1 p-6 space-y-6 relative z-10">
            {/* Header & Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-emerald-400" />
                  </div>
                  <h1 className="text-3xl font-headline font-bold text-white tracking-tight uppercase">Compliance & Usage</h1>
                </div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] font-bold">Audit Trail & Chemical Consumption Tracking</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-emerald-400 transition-colors" />
                  <Input
                    placeholder="Search logs..."
                    className="w-64 h-11 bg-white/5 border-white/10 pl-10 text-xs text-white focus-visible:ring-emerald-500/50"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button
                  onClick={handleSeedComplianceData}
                  className="h-11 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 font-bold uppercase tracking-widest gap-2"
                >
                  <Database className="w-4 h-4" />
                  Provision Demo Data
                </Button>
              </div>
            </div>

            <div className="mt-6">
                <Card className="glass-card border-white/5 bg-white/[0.02] rounded-2xl overflow-hidden">
                  <CardHeader className="bg-white/5 border-b border-white/5 px-6 py-4">
                    <CardTitle className="text-sm font-bold text-white uppercase tracking-widest">Compliance Audit Trail</CardTitle>
                    <p className="text-[9px] text-muted-foreground uppercase tracking-[0.2em]">Regulatory compliance and security events</p>
                  </CardHeader>
                  <CardContent className="p-0">
                    {complianceLoading ? (
                      <div className="h-64 flex flex-col items-center justify-center gap-4">
                        <Loader2 className="w-10 h-10 text-emerald-400 animate-spin" />
                        <p className="text-xs font-bold text-emerald-400/60 uppercase tracking-widest">Loading Compliance Logs...</p>
                      </div>
                    ) : filteredComplianceLogs && filteredComplianceLogs.length > 0 ? (
                      <Table>
                        <TableHeader className="bg-white/[0.02]">
                          <TableRow className="border-white/5 hover:bg-transparent uppercase">
                            <TableHead className="text-[9px] font-bold py-5 pl-6">Timestamp</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">User</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">Action</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">Batch ID</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">Status</TableHead>
                            <TableHead className="text-[9px] font-bold py-5 pr-6">Location</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredComplianceLogs.map((log) => (
                            <TableRow key={log.id} className="border-white/5 hover:bg-emerald-500/5 transition-all">
                              <TableCell className="py-5 pl-6 text-xs text-muted-foreground">
                                {new Date(log.timestamp).toLocaleString()}
                              </TableCell>
                              <TableCell className="py-5">
                                <div className="flex items-center gap-2">
                                  <User className="w-4 h-4 text-emerald-400" />
                                  <span className="text-xs font-bold text-white">{log.user}</span>
                                </div>
                              </TableCell>
                              <TableCell className="py-5 text-xs text-white/90">{log.action}</TableCell>
                              <TableCell className="py-5 text-xs font-mono text-emerald-400">{log.batchId}</TableCell>
                              <TableCell className="py-5">
                                <Badge className={cn("text-[8px] font-bold uppercase py-0.5 h-5 border px-2", getComplianceStatusColor(log.status))}>
                                  {log.status}
                                </Badge>
                              </TableCell>
                              <TableCell className="py-5 pr-6 text-xs text-muted-foreground">
                                {log.location}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    ) : (
                      <div className="h-64 flex flex-col items-center justify-center gap-4 text-muted-foreground">
                        <ShieldCheck className="w-12 h-12 opacity-20" />
                        <p className="text-xs uppercase tracking-widest">No compliance logs found.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
            </div>
          </main>

          <footer className="p-6 border-t border-white/5 text-center">
            <p className="text-[9px] text-muted-foreground uppercase tracking-[0.4em] font-bold">
              ChemGuard AI Pharma Terminal | Node v4.2.1-PH | Compliance & Usage Tracking
            </p>
          </footer>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}