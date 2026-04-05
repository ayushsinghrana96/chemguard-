"use client"

import * as React from "react"
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase"
import { collection, query, orderBy, doc, setDoc, updateDoc, deleteDoc } from "firebase/firestore"
import { toast } from "@/hooks/use-toast"
import { Collections } from "@/lib/firestore-collections"

export function useUsageLogs() {
  const db = useFirestore()

  const usageLogsQuery = useMemoFirebase(() => {
    return query(collection(db, Collections.USAGE_LOGS), orderBy("timestamp", "desc"))
  }, [db])

  const { data: usageLogs, isLoading, error } = useCollection(usageLogsQuery)

  const createUsageLog = React.useCallback(async (payload: any) => {
    try {
      const docRef = doc(collection(db, Collections.USAGE_LOGS))
      await setDoc(docRef, { ...payload, createdAt: new Date().toISOString(), timestamp: new Date().toISOString() })
      toast({ title: "Usage log created", description: "Log added to stream", status: "success" })
      return docRef.id
    } catch (err) {
      toast({ title: "Create usage log failed", description: String(err), status: "error" })
      throw err
    }
  }, [db])

  const updateUsageLog = React.useCallback(async (id: string, payload: any) => {
    try {
      const docRef = doc(db, Collections.USAGE_LOGS, id)
      await updateDoc(docRef, { ...payload, updatedAt: new Date().toISOString() })
      toast({ title: "Usage log updated", description: "Log updated", status: "success" })
    } catch (err) {
      toast({ title: "Update usage log failed", description: String(err), status: "error" })
      throw err
    }
  }, [db])

  const deleteUsageLog = React.useCallback(async (id: string) => {
    try {
      await deleteDoc(doc(db, Collections.USAGE_LOGS, id))
      toast({ title: "Usage log deleted", description: "Log removed", status: "success" })
    } catch (err) {
      toast({ title: "Delete usage log failed", description: String(err), status: "error" })
      throw err
    }
  }, [db])

  return { usageLogs, isLoading, error, createUsageLog, updateUsageLog, deleteUsageLog }
}