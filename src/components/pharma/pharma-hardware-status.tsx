"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Thermometer, Lock, Video, MoreHorizontal } from "lucide-react"

export function PharmaHardwareStatus() {
  return (
    <Card className="glass-card bg-[#111827]/40 border-white/5">
      <CardHeader className="py-3 flex flex-row items-center justify-between border-b border-white/5 px-6">
        <CardTitle className="text-xs font-headline font-bold text-white uppercase tracking-widest">Devices</CardTitle>
        <MoreHorizontal className="w-4 h-4 text-muted-foreground/50 cursor-pointer" />
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {/* Temperature Sensors */}
        <div className="flex items-center gap-3 p-2 bg-white/2 rounded-lg border border-white/5">
          <Thermometer className="w-4 h-4 text-emerald-500 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-[9px] font-bold text-white/80 uppercase">Temp</p>
            <p className="text-[10px] text-emerald-400 font-semibold">Online: 2,410</p>
          </div>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <div className="w-2 h-2 rounded-full bg-red-500" />
          </div>
        </div>

        {/* Tamper Sensors */}
        <div className="flex items-center gap-3 p-2 bg-white/2 rounded-lg border border-white/5">
          <Lock className="w-4 h-4 text-red-500 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-[9px] font-bold text-white/80 uppercase">Tamper</p>
            <p className="text-[10px] text-red-400 font-semibold">Activity: 2</p>
          </div>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
        </div>

        {/* Cameras */}
        <div className="flex items-center gap-3 p-2 bg-white/2 rounded-lg border border-white/5">
          <Video className="w-4 h-4 text-cyan-500 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-[9px] font-bold text-white/80 uppercase">Cameras</p>
            <p className="text-[10px] text-cyan-400 font-semibold">Online: 295</p>
          </div>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-cyan-500" />
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
