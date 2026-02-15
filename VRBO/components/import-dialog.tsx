"use client"

import React from "react"

import { useState, useCallback } from "react"
import { Upload, FileSpreadsheet, Loader2 } from "lucide-react"
import { useAppStore } from "@/lib/store"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

export function ImportDialog() {
  const importDialogOpen = useAppStore((s) => s.importDialogOpen)
  const setImportDialogOpen = useAppStore((s) => s.setImportDialogOpen)
  const processImport = useAppStore((s) => s.processImport)
  const isImporting = useAppStore((s) => s.isImporting)

  const [file, setFile] = useState<File | null>(null)
  const [dragOver, setDragOver] = useState(false)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) setFile(droppedFile)
  }, [])

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) setFile(selectedFile)
  }, [])

  const handleImport = async () => {
    if (!file) return
    await processImport(file)
    setFile(null)
  }

  return (
    <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <FileSpreadsheet className="h-5 w-5 text-primary" />
            Importation en masse
          </DialogTitle>
          <DialogDescription>
            Importez un fichier Excel contenant toutes les donnees (recharges, compatibilites, visibilite).
          </DialogDescription>
        </DialogHeader>

        <div
          onDragOver={(e) => {
            e.preventDefault()
            setDragOver(true)
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 transition-colors ${
            dragOver ? "border-primary bg-primary/5" : "border-border bg-muted/30"
          }`}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <Upload className="h-6 w-6 text-primary" />
          </div>
          {file ? (
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">{file.name}</p>
              <p className="text-xs text-muted-foreground">
                {(file.size / 1024).toFixed(1)} Ko
              </p>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">
                Glissez-deposez votre fichier ici
              </p>
              <p className="text-xs text-muted-foreground">ou cliquez pour parcourir</p>
            </div>
          )}
          <label htmlFor="file-upload">
            <input
              id="file-upload"
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileChange}
              className="hidden"
            />
            <span className="cursor-pointer text-sm font-medium text-primary hover:underline">
              Parcourir
            </span>
          </label>
        </div>

        <div className="rounded-lg bg-muted/50 p-3">
          <p className="text-xs text-muted-foreground leading-relaxed">
            Le fichier doit contenir plusieurs feuilles : <strong className="text-foreground">Recharges</strong>, <strong className="text-foreground">Compatibilites</strong>, <strong className="text-foreground">Visibilite</strong>.
            <br />
            Formats autorises : .xlsx, .xls
          </p>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setImportDialogOpen(false)} disabled={isImporting}>
            Annuler
          </Button>
          <Button onClick={handleImport} disabled={!file || isImporting} className="gap-2">
            {isImporting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyse en cours...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" />
                Importer
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
