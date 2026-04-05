"use client"

import * as React from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { PharmaSidebar } from "@/components/pharma/pharma-sidebar"
import { PharmaTopBar } from "@/components/pharma/pharma-top-bar"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  Filter,
  Plus,
  Database,
  Beaker,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Loader2
} from "lucide-react"
import { useChemicals } from "@/hooks/useChemicals"
import { cn } from "@/lib/utils"
import { toast } from "@/hooks/use-toast"
import { writeBatch, doc } from "firebase/firestore"
import { useFirestore } from "@/firebase"
import { Collections } from "@/lib/firestore-collections"
/**
 * Inventory & Batches Page - Combined chemical inventory and batch management.
 */
export default function InventoryBatchesPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [activeTab, setActiveTab] = React.useState("inventory")

  const { chemicals, isLoading: chemicalsLoading, error: chemicalsError } = useChemicals()
  const db = useFirestore()

  React.useEffect(() => {
    if (chemicalsError) {
      toast({ title: "Data load failed", description: String(chemicalsError), status: "error" })
    }
  }, [chemicalsError])

  // Filter data based on search
  const filteredInventory = React.useMemo(() => {
    if (!chemicals) return []
    if (!searchQuery) return chemicals

    return chemicals.filter(item =>
      item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.batchId?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.manufacturer?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location?.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [chemicals, searchQuery])

  const filteredBatches = React.useMemo(() => {
    if (!chemicals) return []

    const batchMap: Record<string, any> = {}
    chemicals.forEach(item => {
      if (item.batchId) {
        batchMap[item.batchId] = {
          id: item.batchId,
          chemicalName: item.name,
          manufacturer: item.manufacturer,
          expiryDate: item.expiryDate,
          status: item.status,
          quantity: item.quantity,
          unit: item.unit,
          createdAt: item.createdAt
        }
      }
    })

    const batchList = Object.values(batchMap)
    if (!searchQuery) return batchList

    return batchList.filter(batch =>
      batch.id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      batch.chemicalName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      batch.manufacturer?.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [chemicals, searchQuery])

  const handleSeedInventoryData = async () => {
    const batch = writeBatch(db)
    const demoItems = [
      { id: "INV-1001", name: "Hydrochloric Acid", batchId: "B-7721", manufacturer: "GlobalChem", quantity: 500, unit: "L", status: "In Stock", expiryDate: "2025-12-31", location: "Section A-12" },
      { id: "INV-1002", name: "Ammonium Nitrate", batchId: "B-8832", manufacturer: "NitroTech", quantity: 1200, unit: "kg", status: "Quarantined", expiryDate: "2024-11-15", location: "Vault 4" },
      { id: "INV-1003", name: "Sodium Cyanide", batchId: "B-9910", manufacturer: "Precision Reagents", quantity: 50, unit: "kg", status: "Low Stock", expiryDate: "2026-06-20", location: "Haz Room 1" },
      { id: "INV-1004", name: "Sulfuric Acid", batchId: "B-4401", manufacturer: "GlobalChem", quantity: 0, unit: "L", status: "Expired", expiryDate: "2023-10-01", location: "Section B-04" },
    ]

    demoItems.forEach(item => {
      const docRef = doc(db, Collections.CHEMICALS, item.id)
      batch.set(docRef, { ...item, createdAt: new Date().toISOString() })
    })

    try {
      await batch.commit()
      toast({ title: "Inventory Synchronized", description: "Demo chemical inventory has been provisioned." })
    } catch (error) {
      toast({ title: "Error", description: "Failed to provision inventory data." })
    }
  }

  const handleSeedBatchData = async () => {
    const batchOps = writeBatch(db)
    const demoBatches = [
      { id: "B-7721", chemicalName: "Hydrochloric Acid", manufacturer: "GlobalChem", quantity: 500, unit: "L", expiryDate: "2025-12-31", status: "Active", createdAt: new Date().toISOString() },
      { id: "B-8832", chemicalName: "Ammonium Nitrate", manufacturer: "NitroTech", quantity: 1200, unit: "kg", expiryDate: "2024-11-15", status: "Quarantined", createdAt: new Date(Date.now() - 86400000).toISOString() },
      { id: "B-9910", chemicalName: "Sodium Cyanide", manufacturer: "Precision Reagents", quantity: 50, unit: "kg", expiryDate: "2026-06-20", status: "Active", createdAt: new Date(Date.now() - 172800000).toISOString() },
      { id: "B-4401", chemicalName: "Sulfuric Acid", manufacturer: "GlobalChem", quantity: 0, unit: "L", expiryDate: "2023-10-01", status: "Expired", createdAt: new Date(Date.now() - 259200000).toISOString() },
    ]

    demoBatches.forEach(batch => {
      const docRef = doc(db, Collections.CHEMICALS, batch.id)
      batchOps.set(docRef, batch)
    })

    try {
      await batchOps.commit()
      toast({ title: "Batches Synchronized", description: "Demo batch data has been provisioned." })
    } catch (error) {
      toast({ title: "Error", description: "Failed to provision batch data." })
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Stock":
      case "Active": return "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
      case "Low Stock":
      case "Quarantined": return "bg-orange-500/20 text-orange-400 border-orange-500/40"
      case "Expired": return "bg-destructive/20 text-destructive border-destructive/40"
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
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                    <Beaker className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h1 className="text-3xl font-headline font-bold text-white tracking-tight uppercase">Inventory & Batches</h1>
                </div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] font-bold">Chemical Asset Management & Batch Tracking</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-cyan-400 transition-colors" />
                  <Input
                    placeholder="Search inventory/batches..."
                    className="w-64 h-11 bg-white/5 border-white/10 pl-10 text-xs text-white focus-visible:ring-cyan-500/50"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button
                  onClick={activeTab === "inventory" ? handleSeedInventoryData : handleSeedBatchData}
                  className="h-11 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 font-bold uppercase tracking-widest gap-2"
                >
                  <Database className="w-4 h-4" />
                  Provision Demo Data
                </Button>
              </div>
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-white/5 border border-white/10 p-1 h-12">
                <TabsTrigger
                  value="inventory"
                  className="text-[10px] font-bold uppercase tracking-widest data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400 data-[state=active]:border-cyan-500/30"
                >
                  Chemical Inventory ({filteredInventory.length})
                </TabsTrigger>
                <TabsTrigger
                  value="batches"
                  className="text-[10px] font-bold uppercase tracking-widest data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400 data-[state=active]:border-cyan-500/30"
                >
                  Batch Management ({filteredBatches.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="inventory" className="mt-6">
                {/* Inventory Table */}
                <Card className="glass-card border-white/5 bg-white/[0.02] rounded-2xl overflow-hidden">
                  <CardHeader className="bg-white/5 border-b border-white/5 px-6 py-4">
                    <CardTitle className="text-sm font-bold text-white uppercase tracking-widest">Chemical Inventory Matrix</CardTitle>
                    <p className="text-[9px] text-muted-foreground uppercase tracking-[0.2em]">Real-time stock levels and expiry tracking</p>
                  </CardHeader>

                  <CardContent className="p-0">
                    {chemicalsLoading ? (
                      <div className="h-64 flex flex-col items-center justify-center gap-4">
                        <Loader2 className="w-10 h-10 text-cyan-400 animate-spin" />
                        <p className="text-xs font-bold text-cyan-400/60 uppercase tracking-widest">Loading Inventory...</p>
                      </div>
                    ) : filteredInventory && filteredInventory.length > 0 ? (
                      <Table>
                        <TableHeader className="bg-white/[0.02]">
                          <TableRow className="border-white/5 hover:bg-transparent uppercase">
                            <TableHead className="text-[9px] font-bold py-5 pl-6">Chemical Name</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">Batch ID</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">Quantity</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">Status</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">Expiry Date</TableHead>
                            <TableHead className="text-[9px] font-bold py-5 pr-6">Location</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredInventory.map((item) => (
                            <TableRow key={item.id} className="border-white/5 hover:bg-cyan-500/5 transition-all">
                              <TableCell className="py-5 pl-6">
                                <div className="flex flex-col">
                                  <span className="text-xs font-bold text-white">{item.name}</span>
                                  <span className="text-[9px] text-muted-foreground">{item.manufacturer}</span>
                                </div>
                              </TableCell>
                              <TableCell className="py-5 text-xs font-mono text-cyan-400">{item.batchId}</TableCell>
                              <TableCell className="py-5 text-xs text-white/90">
                                {item.quantity} {item.unit}
                              </TableCell>
                              <TableCell className="py-5">
                                <Badge className={cn("text-[8px] font-bold uppercase py-0.5 h-5 border px-2", getStatusColor(item.status))}>
                                  {item.status}
                                </Badge>
                              </TableCell>
                              <TableCell className="py-5 text-xs text-white/90">
                                {new Date(item.expiryDate).toLocaleDateString()}
                              </TableCell>
                              <TableCell className="py-5 pr-6 text-xs text-muted-foreground">
                                {item.location}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    ) : (
                      <div className="h-64 flex flex-col items-center justify-center gap-4 text-muted-foreground">
                        <Beaker className="w-12 h-12 opacity-20" />
                        <p className="text-xs uppercase tracking-widest">No inventory items found.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="batches" className="mt-6">
                {/* Batches Table */}
                <Card className="glass-card border-white/5 bg-white/[0.02] rounded-2xl overflow-hidden">
                  <CardHeader className="bg-white/5 border-b border-white/5 px-6 py-4">
                    <CardTitle className="text-sm font-bold text-white uppercase tracking-widest">Batch Management Matrix</CardTitle>
                    <p className="text-[9px] text-muted-foreground uppercase tracking-[0.2em]">Chemical batch lifecycle and verification</p>
                  </CardHeader>

                  <CardContent className="p-0">
                    {chemicalsLoading ? (
                      <div className="h-64 flex flex-col items-center justify-center gap-4">
                        <Loader2 className="w-10 h-10 text-cyan-400 animate-spin" />
                        <p className="text-xs font-bold text-cyan-400/60 uppercase tracking-widest">Loading Batches...</p>
                      </div>
                    ) : filteredBatches && filteredBatches.length > 0 ? (
                      <Table>
                        <TableHeader className="bg-white/[0.02]">
                          <TableRow className="border-white/5 hover:bg-transparent uppercase">
                            <TableHead className="text-[9px] font-bold py-5 pl-6">Batch ID</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">Chemical Name</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">Quantity</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">Status</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">Expiry Date</TableHead>
                            <TableHead className="text-[9px] font-bold py-5 pr-6">Created</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredBatches.map((batch) => (
                            <TableRow key={batch.id} className="border-white/5 hover:bg-cyan-500/5 transition-all">
                              <TableCell className="py-5 pl-6 text-xs font-mono font-bold text-cyan-400">{batch.id}</TableCell>
                              <TableCell className="py-5">
                                <div className="flex flex-col">
                                  <span className="text-xs font-bold text-white">{batch.chemicalName}</span>
                                  <span className="text-[9px] text-muted-foreground">{batch.manufacturer}</span>
                                </div>
                              </TableCell>
                              <TableCell className="py-5 text-xs text-white/90">
                                {batch.quantity} {batch.unit}
                              </TableCell>
                              <TableCell className="py-5">
                                <Badge className={cn("text-[8px] font-bold uppercase py-0.5 h-5 border px-2", getStatusColor(batch.status))}>
                                  {batch.status}
                                </Badge>
                              </TableCell>
                              <TableCell className="py-5 text-xs text-white/90">
                                {new Date(batch.expiryDate).toLocaleDateString()}
                              </TableCell>
                              <TableCell className="py-5 pr-6 text-xs text-muted-foreground">
                                {new Date(batch.createdAt).toLocaleDateString()}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    ) : (
                      <div className="h-64 flex flex-col items-center justify-center gap-4 text-muted-foreground">
                        <Database className="w-12 h-12 opacity-20" />
                        <p className="text-xs uppercase tracking-widest">No batches found.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </main>

          <footer className="p-6 border-t border-white/5 text-center">
            <p className="text-[9px] text-muted-foreground uppercase tracking-[0.4em] font-bold">
              ChemGuard AI Pharma Terminal | Node v4.2.1-PH | Secure Asset Management
            </p>
          </footer>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}