"use client"

import * as React from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { TransportSidebar } from "@/components/transport/transport-sidebar"
import { TransportTopBar } from "@/components/transport/transport-top-bar"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Cpu,
  Battery,
  Wifi,
  AlertTriangle,
  Activity,
  Database,
  Thermometer,
  Navigation,
  Lock,
  Video,
  MoreVertical,
  Search,
  CheckCircle2,
  MapPin,
  Clock,
  Globe,
  Filter,
  Loader2
} from "lucide-react"
import {
  Area, AreaChart,
  Bar, BarChart,
  ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Line, LineChart, Legend, ReferenceLine
} from "recharts"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase"
import { collection, query, orderBy, limit, doc, setDoc } from "firebase/firestore"
import { cn } from "@/lib/utils"
import { toast } from "@/hooks/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const tempTrendData = [
  { time: "08:00", active: 12, cgt104: 15, cgt103: 10 },
  { time: "10:00", active: 18, cgt104: 22, cgt103: 14 },
  { time: "12:00", active: 15, cgt104: 18, cgt103: 16 },
  { time: "14:00", active: 24, cgt104: 26, cgt103: 20 },
  { time: "16:00", active: 22, cgt104: 20, cgt103: 18 },
  { time: "18:00", active: 30, cgt104: 28, cgt103: 22 },
]

/**
 * Tracking & Hardware Page - Combined device monitoring and logistics tracking hub.
 */
export default function TrackingHardwarePage() {
  const db = useFirestore()
  const [searchQuery, setSearchQuery] = React.useState("")
  const [activeTab, setActiveTab] = React.useState("hardware")

  // Real-time listener for hardware devices
  const hardwareQuery = useMemoFirebase(() => {
    return query(collection(db, "hardware_devices"), orderBy("lastUpdate", "desc"))
  }, [db])

  const { data: hardwareDevices, isLoading: hardwareLoading } = useCollection(hardwareQuery)

  // Real-time listener for checkpoint logs
  const checkpointsQuery = useMemoFirebase(() => {
    return query(collection(db, "checkpoint_logs"), orderBy("arrivalTime", "desc"), limit(50))
  }, [db])

  const { data: checkpoints, isLoading: checkpointsLoading } = useCollection(checkpointsQuery)

  const handleSeedHardwareData = async () => {
    const demoDevices = [
      {
        id: "CGT-104",
        type: "GPS Tracker",
        vehicle: "CGV-102",
        status: "Online",
        battery: 85,
        temperature: 22,
        lastUpdate: new Date().toISOString(),
        location: "I-10 E, Houston, TX"
      },
      {
        id: "CGT-103",
        type: "Sensor Array",
        vehicle: "CGV-215",
        status: "Warning",
        battery: 45,
        temperature: 28,
        lastUpdate: new Date(Date.now() - 300000).toISOString(),
        location: "I-75 N, Atlanta, GA"
      },
      {
        id: "CGT-105",
        type: "Camera System",
        vehicle: "CGV-098",
        status: "Offline",
        battery: 12,
        temperature: 15,
        lastUpdate: new Date(Date.now() - 1800000).toISOString(),
        location: "Unknown"
      }
    ]

    for (const device of demoDevices) {
      await setDoc(doc(db, "hardware_devices", device.id), device, { merge: true })
    }

    toast({
      title: "Hardware Provisioned",
      description: "Device telemetry matrix synchronized."
    })
  }

  const handleSeedCheckpointData = async () => {
    const demoCheckpoints = [
      {
        id: "CHK-001",
        shipmentId: "CGS-00123",
        location: "Houston Facility Checkpoint",
        status: "Passed",
        arrivalTime: new Date().toISOString(),
        departureTime: new Date(Date.now() + 1800000).toISOString(),
        verifiedBy: "Security Scanner"
      },
      {
        id: "CHK-002",
        shipmentId: "AX-789-Q",
        location: "Atlanta Border Control",
        status: "Delayed",
        arrivalTime: new Date(Date.now() - 3600000).toISOString(),
        departureTime: null,
        verifiedBy: "Manual Inspection"
      },
      {
        id: "CHK-003",
        shipmentId: "T11456B",
        location: "Port of Singapore",
        status: "Passed",
        arrivalTime: new Date(Date.now() - 7200000).toISOString(),
        departureTime: new Date(Date.now() - 5400000).toISOString(),
        verifiedBy: "AI Verification"
      }
    ]

    for (const checkpoint of demoCheckpoints) {
      await setDoc(doc(db, "checkpoint_logs", checkpoint.id), checkpoint, { merge: true })
    }

    toast({
      title: "Checkpoints Provisioned",
      description: "Logistics traceability matrix synchronized."
    })
  }

  const getDeviceStatusColor = (status: string) => {
    switch (status) {
      case "Online": return "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
      case "Warning": return "bg-orange-500/20 text-orange-400 border-orange-500/40"
      case "Offline": return "bg-destructive/20 text-destructive border-destructive/40"
      default: return "bg-white/5 text-muted-foreground border-white/10"
    }
  }

  const getCheckpointStatusColor = (status: string) => {
    switch (status) {
      case "Passed": return "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
      case "Delayed": return "bg-orange-500/20 text-orange-400 border-orange-500/40"
      case "Failed": return "bg-destructive/20 text-destructive border-destructive/40"
      default: return "bg-white/5 text-muted-foreground border-white/10"
    }
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-[#050b14] font-body">
        <TransportSidebar />
        <SidebarInset className="flex flex-col flex-1 overflow-y-auto bg-transparent relative">
          <div className="absolute inset-0 pointer-events-none opacity-5">
            <div className="h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
          </div>

          <TransportTopBar />

          <main className="flex-1 p-6 space-y-6 relative z-10">
            {/* Header & Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                    <Navigation className="w-6 h-6 text-orange-400" />
                  </div>
                  <h1 className="text-3xl font-headline font-bold text-white tracking-tight uppercase">Tracking & Hardware</h1>
                </div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] font-bold">Device Monitoring & Logistics Control | Global SOC</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-orange-400 transition-colors" />
                  <Input
                    placeholder="Search devices/logs..."
                    className="w-64 h-11 bg-white/5 border-white/10 pl-10 text-xs text-white focus-visible:ring-orange-500/50"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button
                  onClick={activeTab === "hardware" ? handleSeedHardwareData : handleSeedCheckpointData}
                  className="h-11 bg-orange-500/10 border border-orange-500/30 text-orange-400 hover:bg-orange-500/20 font-bold uppercase tracking-widest gap-2"
                >
                  <Database className="w-4 h-4" />
                  Provision Mock Data
                </Button>
              </div>
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-white/5 border border-white/10 p-1 h-12">
                <TabsTrigger
                  value="hardware"
                  className="text-[10px] font-bold uppercase tracking-widest data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-400 data-[state=active]:border-orange-500/30"
                >
                  Device Status
                </TabsTrigger>
                <TabsTrigger
                  value="checkpoints"
                  className="text-[10px] font-bold uppercase tracking-widest data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-400 data-[state=active]:border-orange-500/30"
                >
                  Checkpoint Logs
                </TabsTrigger>
              </TabsList>

              <TabsContent value="hardware" className="mt-6">
                {/* Hardware Monitoring Content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Device Status Grid */}
                  <div className="lg:col-span-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {hardwareLoading ? (
                        <div className="col-span-full h-64 flex flex-col items-center justify-center gap-4">
                          <Loader2 className="w-10 h-10 text-orange-400 animate-spin" />
                          <p className="text-xs font-bold text-orange-400/60 uppercase tracking-widest">Establishing Device Links...</p>
                        </div>
                      ) : hardwareDevices && hardwareDevices.length > 0 ? (
                        hardwareDevices.map((device) => (
                          <Card key={device.id} className="glass-card border-white/5 bg-white/[0.02] p-4">
                            <CardHeader className="p-0 pb-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                                    <Cpu className="w-4 h-4 text-orange-400" />
                                  </div>
                                  <div>
                                    <p className="text-xs font-mono font-bold text-orange-400">{device.id}</p>
                                    <p className="text-[9px] text-muted-foreground uppercase">{device.type}</p>
                                  </div>
                                </div>
                                <Badge className={cn("text-[8px] font-bold uppercase py-0.5 h-5 border px-2", getDeviceStatusColor(device.status))}>
                                  {device.status}
                                </Badge>
                              </div>
                            </CardHeader>
                            <CardContent className="p-0 space-y-3">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-muted-foreground">Battery</span>
                                <span className="font-bold text-white">{device.battery}%</span>
                              </div>
                              <div className="w-full bg-white/10 rounded-full h-2">
                                <div
                                  className="bg-orange-500 h-2 rounded-full transition-all"
                                  style={{ width: `${device.battery}%` }}
                                />
                              </div>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-muted-foreground">Temperature</span>
                                <span className="font-bold text-white">{device.temperature}°C</span>
                              </div>
                              <div className="text-[9px] text-muted-foreground truncate">
                                {device.location}
                              </div>
                            </CardContent>
                          </Card>
                        ))
                      ) : (
                        <div className="col-span-full h-64 flex flex-col items-center justify-center gap-4 text-muted-foreground">
                          <Cpu className="w-12 h-12 opacity-20" />
                          <p className="text-xs uppercase tracking-widest">No devices detected.</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Temperature Trends Chart */}
                  <div className="lg:col-span-4">
                    <Card className="glass-card border-white/5 bg-white/[0.02] p-6 h-full">
                      <CardHeader className="p-0 pb-4">
                        <CardTitle className="text-sm font-bold text-white uppercase tracking-widest">Temperature Trends</CardTitle>
                        <p className="text-[9px] text-muted-foreground uppercase tracking-[0.2em]">Device thermal monitoring</p>
                      </CardHeader>
                      <CardContent className="p-0">
                        <ResponsiveContainer width="100%" height={200}>
                          <AreaChart data={tempTrendData}>
                            <defs>
                              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                            <XAxis dataKey="time" stroke="#ffffff60" fontSize={10} />
                            <YAxis stroke="#ffffff60" fontSize={10} />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: '#0a0f18',
                                border: '1px solid #ffffff20',
                                borderRadius: '8px'
                              }}
                            />
                            <Area
                              type="monotone"
                              dataKey="active"
                              stroke="#f97316"
                              fillOpacity={1}
                              fill="url(#tempGradient)"
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="checkpoints" className="mt-6">
                {/* Checkpoint Logs Content */}
                <div className="glass-card border-white/5 bg-white/[0.02] rounded-2xl overflow-hidden">
                  <div className="bg-white/5 border-b border-white/5 px-6 py-4">
                    <p className="text-[10px] font-bold text-orange-400 uppercase tracking-[0.2em]">Real-Time Checkpoint Matrix</p>
                  </div>

                  <div className="overflow-auto">
                    {checkpointsLoading ? (
                      <div className="h-64 flex flex-col items-center justify-center gap-4">
                        <Loader2 className="w-10 h-10 text-orange-400 animate-spin" />
                        <p className="text-xs font-bold text-orange-400/60 uppercase tracking-widest">Establishing Checkpoint Links...</p>
                      </div>
                    ) : checkpoints && checkpoints.length > 0 ? (
                      <Table>
                        <TableHeader className="bg-white/[0.02]">
                          <TableRow className="border-white/5 hover:bg-transparent uppercase">
                            <TableHead className="text-[9px] font-bold py-5 pl-6">Checkpoint ID</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">Shipment</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">Location</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">Status</TableHead>
                            <TableHead className="text-[9px] font-bold py-5">Arrival</TableHead>
                            <TableHead className="text-[9px] font-bold py-5 pr-6">Verified By</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {checkpoints.map((checkpoint) => (
                            <TableRow
                              key={checkpoint.id}
                              className="border-white/5 hover:bg-orange-500/5 transition-all"
                            >
                              <TableCell className="py-5 pl-6">
                                <span className="text-xs font-mono font-bold text-orange-400">{checkpoint.id}</span>
                              </TableCell>
                              <TableCell className="py-5">
                                <span className="text-xs font-mono text-white">{checkpoint.shipmentId}</span>
                              </TableCell>
                              <TableCell className="py-5 text-xs text-muted-foreground">
                                {checkpoint.location}
                              </TableCell>
                              <TableCell className="py-5">
                                <Badge className={cn("text-[8px] font-bold uppercase py-0.5 h-5 border px-2", getCheckpointStatusColor(checkpoint.status))}>
                                  {checkpoint.status}
                                </Badge>
                              </TableCell>
                              <TableCell className="py-5 text-xs text-white/90">
                                {new Date(checkpoint.arrivalTime).toLocaleString()}
                              </TableCell>
                              <TableCell className="py-5 pr-6 text-xs text-muted-foreground">
                                {checkpoint.verifiedBy}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    ) : (
                      <div className="h-64 flex flex-col items-center justify-center gap-4 text-muted-foreground">
                        <MapPin className="w-12 h-12 opacity-20" />
                        <p className="text-xs uppercase tracking-widest">No checkpoint logs detected.</p>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </main>

          <footer className="p-6 border-t border-white/5 text-center">
            <p className="text-[9px] text-muted-foreground uppercase tracking-[0.4em] font-bold">
              ChemGuard AI Logistics Security Terminal | Node v4.2.1-TR | Satellite: GALILEO-9
            </p>
          </footer>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}