import { Loader2 } from "lucide-react"

export default function Loading() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#0a0f18] text-white">
      <Loader2 className="w-10 h-10 text-orange-500 animate-spin mb-4" />
      <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Loading Logistics Network...</p>
    </div>
  )
}
