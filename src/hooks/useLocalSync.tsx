"use client"

import { useState, useEffect } from "react"
import { MOCK_CHEMICALS, MOCK_SHIPMENTS, MOCK_ALERTS, MOCK_COMPLIANCE_LOGS } from "@/lib/mock-data"

type CollectionKeys = "chemicals" | "shipments" | "alerts" | "compliance_logs"

const initialData: Record<CollectionKeys, any[]> = {
  chemicals: MOCK_CHEMICALS,
  shipments: MOCK_SHIPMENTS,
  alerts: MOCK_ALERTS,
  compliance_logs: MOCK_COMPLIANCE_LOGS
}

export function useLocalSync(collectionKey: CollectionKeys) {
  const [data, setData] = useState<any[]>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(collectionKey)
      if (stored) return JSON.parse(stored)
      localStorage.setItem(collectionKey, JSON.stringify(initialData[collectionKey]))
    }
    return initialData[collectionKey]
  })

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === collectionKey && e.newValue) {
        setData(JSON.parse(e.newValue))
      }
    }
    const handleCustom = (e: any) => {
      if (e.detail?.key === collectionKey) {
        setData(e.detail.value)
      }
    }

    if (typeof window !== "undefined") {
      window.addEventListener("storage", handleStorage)
      window.addEventListener("sync-update", handleCustom)
    }
    
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("storage", handleStorage)
        window.removeEventListener("sync-update", handleCustom)
      }
    }
  }, [collectionKey])

  const updateServer = (newData: any[]) => {
    setData(newData)
    if (typeof window !== "undefined") {
      localStorage.setItem(collectionKey, JSON.stringify(newData))
      window.dispatchEvent(new CustomEvent("sync-update", { detail: { key: collectionKey, value: newData } }))
    }
  }

  return [data, updateServer] as const
}
