"use client"

import { AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ErrorBoundary({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#0a0f18] p-6 space-y-4">
      <AlertTriangle className="w-12 h-12 text-destructive" />
      <h2 className="text-xl font-bold text-white uppercase tracking-tight">System Error</h2>
      <p className="text-sm text-destructive max-w-md text-center">{error.message || "An unexpected error occurred in this Pharma module."}</p>
      <Button onClick={() => reset()} className="mt-4 bg-white/10 hover:bg-white/20 text-white" variant="outline">
        Retry Connection
      </Button>
    </div>
  )
}
