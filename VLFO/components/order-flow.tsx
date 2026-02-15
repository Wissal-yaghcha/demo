"use client"

import { useState, useSyncExternalStore, useRef } from "react"
import {
  UserCheck,
  ClipboardCheck,
  CreditCard,
  Truck,
  FileText,
  ArrowLeft,
  ArrowRight,
  Check,
  Printer,
  Plus,
  Trash2,
} from "lucide-react"
import {
  getCartSnapshot,
  subscribeCart,
  clearCart,
} from "@/lib/cart-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { TerminalIcon } from "@/components/terminal-icon"

interface OrderFlowProps {
  onBack: () => void
}

const STEPS = [
  { id: "identification", label: "Identification", icon: UserCheck },
  { id: "confirmation", label: "Confirmation", icon: ClipboardCheck },
  { id: "paiement", label: "Paiement", icon: CreditCard },
  { id: "livraison", label: "Livraison", icon: Truck },
  { id: "recu", label: "Recu", icon: FileText },
]

const PAYMENT_METHODS = [
  { value: "especes", label: "Especes" },
  { value: "carte", label: "Carte bancaire" },
  { value: "cheque", label: "Cheque" },
  { value: "virement", label: "Virement" },
]

interface IdentificationData {
  idType: string
  idNumber: string
  email: string
  nom: string
  prenom: string
  tel: string
}

interface DeliveryData {
  imei: string
  warrantyStart: string
  warrantyEnd: string
}

interface PaymentSplit {
  method: string
  amount: number
}

export function OrderFlow({ onBack }: OrderFlowProps) {
  const cart = useSyncExternalStore(subscribeCart, getCartSnapshot, () => [])
  const [currentStep, setCurrentStep] = useState(0)
  const [identification, setIdentification] = useState<IdentificationData>({
    idType: "",
    idNumber: "",
    email: "",
    nom: "",
    prenom: "",
    tel: "",
  })
  const [paymentSplits, setPaymentSplits] = useState<PaymentSplit[]>([
    { method: "especes", amount: 0 },
  ])
  const [deliveryItems, setDeliveryItems] = useState<Record<string, DeliveryData>>({})
  const [orderComplete, setOrderComplete] = useState(false)
  const receiptRef = useRef<HTMLDivElement>(null)

  const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}`
  const total = cart.reduce((s, i) => s + i.terminal.price * i.quantity, 0)
  const totalSplitAmount = paymentSplits.reduce((s, p) => s + (p.amount || 0), 0)
  const remaining = total - totalSplitAmount

  function addSplit() {
    setPaymentSplits((prev) => [...prev, { method: "carte", amount: 0 }])
  }

  function removeSplit(index: number) {
    setPaymentSplits((prev) => prev.filter((_, i) => i !== index))
  }

  function updateSplit(index: number, field: keyof PaymentSplit, value: string | number) {
    setPaymentSplits((prev) =>
      prev.map((s, i) => (i === index ? { ...s, [field]: value } : s))
    )
  }

  function fillRemaining(index: number) {
    const otherTotal = paymentSplits.reduce(
      (s, p, i) => (i === index ? s : s + (p.amount || 0)),
      0
    )
    const leftover = Math.max(0, total - otherTotal)
    updateSplit(index, "amount", leftover)
  }

  function canProceed(): boolean {
    switch (currentStep) {
      case 0:
        return !!(
          identification.idType &&
          identification.idNumber &&
          identification.email &&
          identification.nom &&
          identification.prenom &&
          identification.tel
        )
      case 1:
        return true
      case 2: {
        const allHaveMethod = paymentSplits.every((p) => p.method)
        const allHaveAmount = paymentSplits.every((p) => p.amount > 0)
        const totalMatch = Math.abs(totalSplitAmount - total) < 0.01
        return allHaveMethod && allHaveAmount && totalMatch
      }
      case 3: {
        const allFilled = cart.every((item) => {
          const d = deliveryItems[item.terminal.id]
          return d && d.imei.trim().length > 0
        })
        return allFilled
      }
      default:
        return true
    }
  }

  function handleNext() {
    if (currentStep === 3) {
      const updatedDelivery = { ...deliveryItems }
      for (const item of cart) {
        if (updatedDelivery[item.terminal.id]?.imei) {
          const now = new Date()
          const end = new Date(now)
          end.setFullYear(end.getFullYear() + 2)
          updatedDelivery[item.terminal.id] = {
            ...updatedDelivery[item.terminal.id],
            warrantyStart: now.toLocaleDateString("fr-FR"),
            warrantyEnd: end.toLocaleDateString("fr-FR"),
          }
        }
      }
      setDeliveryItems(updatedDelivery)
      setOrderComplete(true)
    }
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  function handlePrev() {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  function handleFinish() {
    clearCart()
    onBack()
  }

  function handlePrint() {
    window.print()
  }

  function updateDeliveryItem(terminalId: string, field: keyof DeliveryData, value: string) {
    setDeliveryItems((prev) => ({
      ...prev,
      [terminalId]: {
        ...prev[terminalId],
        [field]: value,
      },
    }))
  }

  function getPaymentLabel(method: string) {
    return PAYMENT_METHODS.find((m) => m.value === method)?.label || method
  }

  const paymentSummary = paymentSplits
    .filter((p) => p.amount > 0)
    .map((p) => `${getPaymentLabel(p.method)}: ${p.amount.toLocaleString("fr-MA")} MAD`)
    .join(" / ")

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack} aria-label="Retour au catalogue">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h2 className="text-2xl font-bold text-foreground">Processus de Commande</h2>
      </div>

      {/* Step indicators */}
      <div className="flex items-center gap-1 overflow-x-auto pb-2">
        {STEPS.map((step, idx) => {
          const Icon = step.icon
          const isActive = idx === currentStep
          const isDone = idx < currentStep
          return (
            <div key={step.id} className="flex items-center">
              <div
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : isDone
                      ? "bg-accent text-accent-foreground"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {isDone ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Icon className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">{step.label}</span>
              </div>
              {idx < STEPS.length - 1 && (
                <div
                  className={`mx-1 h-px w-4 ${
                    isDone ? "bg-primary" : "bg-border"
                  }`}
                />
              )}
            </div>
          )
        })}
      </div>

      <div className="min-h-[400px] rounded-lg border border-border bg-card p-6">
        {/* Step 0: Identification */}
        {currentStep === 0 && (
          <div className="flex flex-col gap-6">
            <h3 className="text-lg font-semibold text-foreground">Identification du client</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="idType" className="text-foreground">{"Code d'identite"}</Label>
                <Select
                  value={identification.idType}
                  onValueChange={(v) =>
                    setIdentification((prev) => ({ ...prev, idType: v }))
                  }
                >
                  <SelectTrigger id="idType">
                    <SelectValue placeholder="Type de document" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cin">CIN</SelectItem>
                    <SelectItem value="passeport">Passeport</SelectItem>
                    <SelectItem value="carte_sejour">Carte de Sejour</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="idNumber" className="text-foreground">Numero du document</Label>
                <Input
                  id="idNumber"
                  placeholder="Ex: AB123456"
                  value={identification.idNumber}
                  onChange={(e) =>
                    setIdentification((prev) => ({
                      ...prev,
                      idNumber: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="nom" className="text-foreground">Nom</Label>
                <Input
                  id="nom"
                  placeholder="Nom du client"
                  value={identification.nom}
                  onChange={(e) =>
                    setIdentification((prev) => ({ ...prev, nom: e.target.value }))
                  }
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="prenom" className="text-foreground">Prenom</Label>
                <Input
                  id="prenom"
                  placeholder="Prenom du client"
                  value={identification.prenom}
                  onChange={(e) =>
                    setIdentification((prev) => ({
                      ...prev,
                      prenom: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="email" className="text-foreground">Email de contrat</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="client@email.com"
                  value={identification.email}
                  onChange={(e) =>
                    setIdentification((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="tel" className="text-foreground">Telephone de contrat</Label>
                <Input
                  id="tel"
                  type="tel"
                  placeholder="06XXXXXXXX"
                  value={identification.tel}
                  onChange={(e) =>
                    setIdentification((prev) => ({ ...prev, tel: e.target.value }))
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Confirmation (recap) */}
        {currentStep === 1 && (
          <div className="flex flex-col gap-6">
            <h3 className="text-lg font-semibold text-foreground">Recapitulatif de la commande</h3>
            <div className="rounded-lg border border-border p-4">
              <h4 className="mb-3 text-sm font-medium text-muted-foreground">
                Informations client
              </h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-muted-foreground">Nom complet</span>
                <span className="font-medium text-foreground">
                  {identification.prenom} {identification.nom}
                </span>
                <span className="text-muted-foreground">Document</span>
                <span className="font-medium text-foreground">
                  {identification.idType === "cin"
                    ? "CIN"
                    : identification.idType === "passeport"
                      ? "Passeport"
                      : "Carte de Sejour"}{" "}
                  - {identification.idNumber}
                </span>
                <span className="text-muted-foreground">Email</span>
                <span className="font-medium text-foreground">{identification.email}</span>
                <span className="text-muted-foreground">Telephone</span>
                <span className="font-medium text-foreground">{identification.tel}</span>
              </div>
            </div>

            <Separator />

            <div className="rounded-lg border border-border p-4">
              <h4 className="mb-3 text-sm font-medium text-muted-foreground">
                Terminaux commandes
              </h4>
              <div className="flex flex-col gap-3">
                {cart.map((item) => (
                  <div
                    key={item.terminal.id}
                    className="flex items-center justify-between rounded-md bg-muted/50 p-3"
                  >
                    <div className="flex items-center gap-3">
                      <TerminalIcon category={item.terminal.category} size="sm" />
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.terminal.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Qte: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-foreground">
                      {(item.terminal.price * item.quantity).toLocaleString("fr-MA")} MAD
                    </p>
                  </div>
                ))}
              </div>
              <Separator className="my-3" />
              <div className="flex items-center justify-between">
                <span className="font-medium text-foreground">Total</span>
                <span className="text-lg font-bold text-primary">
                  {total.toLocaleString("fr-MA")} MAD
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Paiement with split */}
        {currentStep === 2 && (
          <div className="flex flex-col gap-6">
            <h3 className="text-lg font-semibold text-foreground">Mode de paiement</h3>
            <div className="rounded-lg border border-border p-4">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Montant total a payer</span>
                <span className="text-xl font-bold text-primary">
                  {total.toLocaleString("fr-MA")} MAD
                </span>
              </div>
              <Separator className="mb-4" />

              <p className="mb-3 text-sm text-muted-foreground">
                Vous pouvez decouper le paiement en plusieurs modes. Le total des montants doit correspondre au montant total de la commande.
              </p>

              <div className="flex flex-col gap-3">
                {paymentSplits.map((split, index) => (
                  <div
                    key={index}
                    className="flex flex-col gap-3 rounded-lg border border-border bg-muted/30 p-4 sm:flex-row sm:items-end"
                  >
                    <div className="flex-1">
                      <Label className="mb-1.5 block text-xs text-muted-foreground">
                        Mode de paiement
                      </Label>
                      <Select
                        value={split.method}
                        onValueChange={(v) => updateSplit(index, "method", v)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {PAYMENT_METHODS.map((pm) => (
                            <SelectItem key={pm.value} value={pm.value}>
                              {pm.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex-1">
                      <Label className="mb-1.5 block text-xs text-muted-foreground">
                        Montant (MAD)
                      </Label>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          min={0}
                          max={total}
                          value={split.amount || ""}
                          placeholder="0"
                          onChange={(e) =>
                            updateSplit(index, "amount", Number.parseFloat(e.target.value) || 0)
                          }
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          className="shrink-0 bg-transparent text-xs"
                          onClick={() => fillRemaining(index)}
                          title="Remplir le reste"
                        >
                          Reste
                        </Button>
                      </div>
                    </div>
                    {paymentSplits.length > 1 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 shrink-0 text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => removeSplit(index)}
                        aria-label="Supprimer ce mode"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                className="mt-3 gap-1 bg-transparent"
                onClick={addSplit}
              >
                <Plus className="h-3.5 w-3.5" />
                Ajouter un mode de paiement
              </Button>

              <Separator className="my-4" />

              {/* Summary bar */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Total reparti</span>
                  <span className={`font-semibold ${Math.abs(remaining) < 0.01 ? "text-foreground" : "text-destructive"}`}>
                    {totalSplitAmount.toLocaleString("fr-MA")} MAD
                  </span>
                </div>
                {Math.abs(remaining) >= 0.01 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Reste a repartir</span>
                    <span className="font-semibold text-destructive">
                      {remaining.toLocaleString("fr-MA")} MAD
                    </span>
                  </div>
                )}
                {Math.abs(remaining) < 0.01 && (
                  <div className="flex items-center gap-2 rounded-md bg-accent/50 p-2 text-xs text-accent-foreground">
                    <Check className="h-3.5 w-3.5" />
                    Le montant total est correctement reparti
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Livraison */}
        {currentStep === 3 && (
          <div className="flex flex-col gap-6">
            <h3 className="text-lg font-semibold text-foreground">Livraison - Saisie IMEI</h3>
            <p className="text-sm text-muted-foreground">
              Saisissez le numero IMEI pour chaque terminal commande.
            </p>
            <div className="flex flex-col gap-4">
              {cart.map((item) => {
                const d = deliveryItems[item.terminal.id]
                return (
                  <div
                    key={item.terminal.id}
                    className="rounded-lg border border-border p-4"
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <TerminalIcon category={item.terminal.category} size="sm" />
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {item.terminal.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Qte: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-col gap-2">
                        <Label className="text-foreground">Numero IMEI</Label>
                        <Input
                          placeholder="Saisissez le IMEI"
                          value={d?.imei || ""}
                          onChange={(e) =>
                            updateDeliveryItem(
                              item.terminal.id,
                              "imei",
                              e.target.value
                            )
                          }
                        />
                      </div>
                      {d?.warrantyStart && (
                        <div className="grid grid-cols-2 gap-2 rounded-md bg-accent/50 p-3 text-sm">
                          <span className="text-muted-foreground">
                            Date debut garantie
                          </span>
                          <span className="font-medium text-foreground">
                            {d.warrantyStart}
                          </span>
                          <span className="text-muted-foreground">
                            Date fin garantie
                          </span>
                          <span className="font-medium text-foreground">
                            {d.warrantyEnd}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Step 4: Recu */}
        {currentStep === 4 && (
          <div className="flex flex-col gap-6" ref={receiptRef}>
            <div className="mx-auto w-full max-w-lg rounded-lg border-2 border-dashed border-border p-6">
              <div className="mb-4 flex flex-col items-center gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
                  <Check className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Recu de vente</h3>
                <p className="text-xs text-muted-foreground">
                  Commande N° {orderNumber}
                </p>
                <p className="text-xs text-muted-foreground">
                  {new Date().toLocaleDateString("fr-FR")} - {new Date().toLocaleTimeString("fr-FR")}
                </p>
              </div>

              <Separator className="my-3" />

              <div className="mb-4 grid grid-cols-2 gap-1 text-xs">
                <span className="text-muted-foreground">Client</span>
                <span className="font-medium text-foreground">
                  {identification.prenom} {identification.nom}
                </span>
                <span className="text-muted-foreground">Document</span>
                <span className="font-medium text-foreground">
                  {identification.idType?.toUpperCase()} - {identification.idNumber}
                </span>
                <span className="text-muted-foreground">Email</span>
                <span className="font-medium text-foreground">{identification.email}</span>
                <span className="text-muted-foreground">Telephone</span>
                <span className="font-medium text-foreground">{identification.tel}</span>
              </div>

              <Separator className="my-3" />

              {/* Payment breakdown on receipt */}
              <h4 className="mb-2 text-sm font-semibold text-foreground">Paiement</h4>
              <div className="mb-4 flex flex-col gap-1">
                {paymentSplits.filter((p) => p.amount > 0).map((split, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{getPaymentLabel(split.method)}</span>
                    <span className="font-medium text-foreground">
                      {split.amount.toLocaleString("fr-MA")} MAD
                    </span>
                  </div>
                ))}
              </div>

              <Separator className="my-3" />

              <h4 className="mb-2 text-sm font-semibold text-foreground">Articles</h4>
              <div className="flex flex-col gap-2">
                {cart.map((item) => {
                  const d = deliveryItems[item.terminal.id]
                  return (
                    <div
                      key={item.terminal.id}
                      className="rounded-md bg-muted/50 p-3 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-foreground">{item.terminal.name}</span>
                        <span className="font-semibold text-foreground">
                          {(item.terminal.price * item.quantity).toLocaleString("fr-MA")} MAD
                        </span>
                      </div>
                      <p className="text-muted-foreground">
                        {item.quantity} x {item.terminal.price.toLocaleString("fr-MA")} MAD
                      </p>
                      {d && (
                        <div className="mt-1 text-muted-foreground">
                          <p>IMEI: {d.imei}</p>
                          <p>
                            Garantie: {d.warrantyStart} - {d.warrantyEnd}
                          </p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              <Separator className="my-3" />

              <div className="flex items-center justify-between text-base">
                <span className="font-bold text-foreground">TOTAL</span>
                <span className="text-xl font-bold text-primary">
                  {total.toLocaleString("fr-MA")} MAD
                </span>
              </div>

              <p className="mt-4 text-center text-[10px] text-muted-foreground">
                Merci pour votre achat chez Orange Maroc.
              </p>
            </div>

            <div className="flex justify-center gap-4 print:hidden">
              <Button variant="outline" onClick={handlePrint} className="gap-2 bg-transparent">
                <Printer className="h-4 w-4" />
                Imprimer
              </Button>
              <Button onClick={handleFinish} className="gap-2">
                <Check className="h-4 w-4" />
                Terminer
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Navigation buttons */}
      {currentStep < 4 && (
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="gap-2 bg-transparent"
          >
            <ArrowLeft className="h-4 w-4" />
            Precedent
          </Button>
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="gap-2"
          >
            {currentStep === 3 ? "Valider" : "Suivant"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  )
}
