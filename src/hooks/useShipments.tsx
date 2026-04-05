"use client"

import * as React from "react"
import { toast } from "@/hooks/use-toast"
import { useLocalSync } from "@/hooks/useLocalSync"

export function useShipments() {
  const [shipments, setShipments] = useLocalSync("shipments")

  const createShipment = React.useCallback(async (payload: any) => {
    const id = "ship-" + Date.now()
    setShipments([{ ...payload, id, createdAt: new Date().toISOString(), lastUpdateAt: new Date().toISOString() }, ...shipments])
    toast({ title: "Shipment created", description: "Shipment saved in system" })
    return id
  }, [shipments, setShipments])

  const updateShipment = React.useCallback(async (id: string, payload: any) => {
    setShipments(shipments.map(s => s.id === id ? { ...s, ...payload, lastUpdateAt: new Date().toISOString() } : s))
    toast({ title: "Shipment updated", description: "Shipment status updated" })
  }, [shipments, setShipments])

  const deleteShipment = React.useCallback(async (id: string) => {
    setShipments(shipments.filter(s => s.id !== id))
    toast({ title: "Shipment deleted", description: "Shipment entry removed" })
  }, [shipments, setShipments])

  return { shipments, isLoading: false, error: null, createShipment, updateShipment, deleteShipment }
}
