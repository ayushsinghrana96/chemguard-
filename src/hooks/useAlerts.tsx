"use client"

import * as React from "react"
import { toast } from "@/hooks/use-toast"
import { useLocalSync } from "@/hooks/useLocalSync"

export function useAlerts() {
  const [alerts, setAlerts] = useLocalSync("alerts")

  const createAlert = React.useCallback(async (payload: any) => {
    const id = "alt-" + Date.now()
    setAlerts([{ ...payload, id, createdAt: new Date().toISOString(), timestamp: new Date().toISOString() }, ...alerts])
    toast({ title: "Alert created", description: "Alert added to global feed" })
    return id
  }, [alerts, setAlerts])

  const upsertAlert = React.useCallback(async (id: string, payload: any) => {
    const existing = alerts.find(a => a.id === id)
    if (existing) {
      setAlerts(alerts.map(a => a.id === id ? { ...a, ...payload, updatedAt: new Date().toISOString() } : a))
    } else {
      setAlerts([{ ...payload, id, updatedAt: new Date().toISOString(), timestamp: payload.timestamp || new Date().toISOString() }, ...alerts])
    }
    toast({ title: "Alert upserted", description: "Alert synchronized in global feed" })
    return id
  }, [alerts, setAlerts])

  const updateAlert = upsertAlert
  
  const resolveAlert = React.useCallback(async (id: string) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, status: "Resolved", updatedAt: new Date().toISOString() } : a))
    toast({ title: "Alert updated", description: "Alert status resolved" })
  }, [alerts, setAlerts])

  const resolveAllAlerts = React.useCallback(async () => {
    setAlerts(alerts.map(a => ({ ...a, status: "Resolved", updatedAt: new Date().toISOString() })))
    toast({ title: "All Alerts Resolved", description: "Perimeter is clear." })
  }, [alerts, setAlerts])

  const deleteAlert = React.useCallback(async (id: string) => {
    setAlerts(alerts.filter(a => a.id !== id))
    toast({ title: "Alert archived", description: "Alert removed from stream" })
  }, [alerts, setAlerts])

  return { alerts, isLoading: false, error: null, createAlert, upsertAlert, updateAlert, resolveAlert, resolveAllAlerts, deleteAlert }
}
