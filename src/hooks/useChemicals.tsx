"use client"

import * as React from "react"
import { toast } from "@/hooks/use-toast"
import { useLocalSync } from "@/hooks/useLocalSync"

export function useChemicals() {
  const [chemicals, setChemicals] = useLocalSync("chemicals")

  const createChemical = React.useCallback(async (payload: any) => {
    const id = "chem-" + Date.now()
    setChemicals([{ ...payload, id, createdAt: new Date().toISOString() }, ...chemicals])
    toast({ title: "Chemical created", description: "Chemical added to inventory" })
    return id
  }, [chemicals, setChemicals])

  const upsertChemical = React.useCallback(async (id: string, payload: any) => {
    const existing = chemicals.find(c => c.id === id)
    if (existing) {
      setChemicals(chemicals.map(c => c.id === id ? { ...c, ...payload, updatedAt: new Date().toISOString() } : c))
    } else {
      setChemicals([{ ...payload, id, updatedAt: new Date().toISOString() }, ...chemicals])
    }
    toast({ title: "Chemical upserted", description: "Inventory item synchronized" })
    return id
  }, [chemicals, setChemicals])

  const updateChemical = upsertChemical

  const deleteChemical = React.useCallback(async (id: string) => {
    setChemicals(chemicals.filter(c => c.id !== id))
    toast({ title: "Chemical deleted", description: "Inventory item removed." })
  }, [chemicals, setChemicals])

  const upsertBatch = upsertChemical

  return { chemicals, isLoading: false, error: null, createChemical, upsertChemical, updateChemical, deleteChemical, upsertBatch }
}
