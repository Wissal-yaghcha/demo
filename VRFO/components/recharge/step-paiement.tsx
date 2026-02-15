"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  CreditCard,
  Banknote,
  FileText,
  ArrowLeft,
  Wallet,
  Check,
  Info,
  ShieldCheck,
} from "lucide-react";

export type PaymentMethod = "carte" | "especes" | "cheque";

interface StepPaiementProps {
  totalAmount: number;
  selectedMethod: PaymentMethod | null;
  onMethodChange: (method: PaymentMethod) => void;
  onNext: () => void;
  onBack: () => void;
}

const paymentOptions: {
  id: PaymentMethod;
  label: string;
  icon: typeof CreditCard;
  description: string;
}[] = [
  {
    id: "carte",
    label: "Carte Bancaire",
    icon: CreditCard,
    description: "Credit / Debit",
  },
  {
    id: "especes",
    label: "Especes",
    icon: Banknote,
    description: "Paiement en liquide",
  },
  {
    id: "cheque",
    label: "Cheque",
    icon: FileText,
    description: "Cheque bancaire",
  },
];

function CarteProcess({ totalAmount }: { totalAmount: number }) {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  return (
    <div className="animate-fade-in-up space-y-3 mt-3 rounded-lg border border-border bg-card p-3.5">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
        <ShieldCheck className="h-3.5 w-3.5 text-green-600" />
        Paiement securise par carte
      </div>

      <div className="space-y-2.5">
        <div className="space-y-1">
          <Label htmlFor="card-number" className="text-[11px] text-muted-foreground">
            Numero de carte
          </Label>
          <Input
            id="card-number"
            placeholder="0000 0000 0000 0000"
            value={cardNumber}
            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
            className="h-8 text-xs font-mono tracking-wider"
            maxLength={19}
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <Label htmlFor="card-expiry" className="text-[11px] text-muted-foreground">
              Expiration
            </Label>
            <Input
              id="card-expiry"
              placeholder="MM/AA"
              value={expiry}
              onChange={(e) => setExpiry(formatExpiry(e.target.value))}
              className="h-8 text-xs font-mono"
              maxLength={5}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="card-cvv" className="text-[11px] text-muted-foreground">
              CVV
            </Label>
            <Input
              id="card-cvv"
              placeholder="123"
              type="password"
              value={cvv}
              onChange={(e) =>
                setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))
              }
              className="h-8 text-xs font-mono"
              maxLength={3}
            />
          </div>
        </div>
      </div>

      <div className="flex items-start gap-1.5 rounded-md bg-blue-50 px-2.5 py-2 text-[11px] text-blue-800">
        <Info className="h-3.5 w-3.5 mt-0.5 shrink-0" />
        <p>
          <strong>{totalAmount.toLocaleString("fr-FR")} DH</strong> sera debite.
          Transaction securisee SSL 256-bit.
        </p>
      </div>
    </div>
  );
}

function ChequeProcess({ totalAmount }: { totalAmount: number }) {
  const [chequeNumber, setChequeNumber] = useState("");
  const [bankName, setBankName] = useState("");

  return (
    <div className="animate-fade-in-up space-y-3 mt-3 rounded-lg border border-border bg-card p-3.5">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
        <FileText className="h-3.5 w-3.5 text-primary" />
        Informations du cheque
      </div>

      <div className="space-y-2.5">
        <div className="space-y-1">
          <Label htmlFor="cheque-number" className="text-[11px] text-muted-foreground">
            Numero du cheque
          </Label>
          <Input
            id="cheque-number"
            placeholder="Ex: 0012345678"
            value={chequeNumber}
            onChange={(e) =>
              setChequeNumber(e.target.value.replace(/\D/g, "").slice(0, 12))
            }
            className="h-8 text-xs font-mono"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="bank-name" className="text-[11px] text-muted-foreground">
            Nom de la banque
          </Label>
          <Input
            id="bank-name"
            placeholder="Attijariwafa Bank, BMCE, CIH..."
            value={bankName}
            onChange={(e) => setBankName(e.target.value)}
            className="h-8 text-xs"
          />
        </div>
      </div>

      <div className="rounded-md bg-amber-50 px-2.5 py-2 space-y-1.5">
        <p className="text-[11px] font-semibold text-amber-900 flex items-center gap-1">
          <Info className="h-3 w-3" />
          Processus
        </p>
        <ol className="text-[11px] text-amber-800 space-y-0.5 ml-4 list-decimal">
          <li>
            Cheque a l{"'"}ordre de <strong>RechargeExpress SARL</strong>
          </li>
          <li>
            Montant : <strong>{totalAmount.toLocaleString("fr-FR")} DH</strong>
          </li>
          <li>Remettez le cheque au responsable</li>
          <li>Activation apres verification (24-48h)</li>
        </ol>
      </div>
    </div>
  );
}

export function StepPaiement({
  totalAmount,
  selectedMethod,
  onMethodChange,
  onNext,
  onBack,
}: StepPaiementProps) {
  return (
    <div className="animate-fade-in-up space-y-4">
      <Card className="border border-border shadow-sm">
        <CardContent className="p-4 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
              <Wallet className="h-4 w-4 text-primary" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Mode de Paiement
              </h2>
              <p className="text-xs text-muted-foreground">
                Choisissez votre mode de paiement
              </p>
            </div>
          </div>

          {/* Total */}
          <div className="rounded-lg bg-foreground px-3 py-2.5 text-center">
            <p className="text-[10px] font-medium text-background/60 uppercase tracking-wider">
              Montant Total
            </p>
            <p className="text-xl font-bold text-background">
              {totalAmount.toLocaleString("fr-FR")} DH
            </p>
          </div>

          {/* Payment methods */}
          <fieldset className="space-y-2">
            <legend className="sr-only">Mode de paiement</legend>
            {paymentOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = selectedMethod === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onMethodChange(option.id)}
                  className={cn(
                    "w-full rounded-lg border px-3 py-2.5 transition-all duration-200 text-left flex items-center gap-2.5",
                    isSelected
                      ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                      : "border-border hover:border-primary/30"
                  )}
                  aria-pressed={isSelected}
                >
                  <div
                    className={cn(
                      "flex h-4 w-4 items-center justify-center rounded-full border-2 shrink-0 transition-colors",
                      isSelected
                        ? "border-primary bg-primary"
                        : "border-muted-foreground/40"
                    )}
                  >
                    {isSelected && (
                      <Check className="h-2.5 w-2.5 text-primary-foreground animate-scale-in" />
                    )}
                  </div>
                  <div
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-md border transition-colors shrink-0",
                      isSelected
                        ? "border-primary/30 bg-primary/10 text-primary"
                        : "border-border bg-muted text-muted-foreground"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground">
                      {option.label}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {option.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </fieldset>

          {/* Process details */}
          {selectedMethod === "carte" && (
            <CarteProcess totalAmount={totalAmount} />
          )}
          {selectedMethod === "cheque" && (
            <ChequeProcess totalAmount={totalAmount} />
          )}
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onBack}
          className="h-8 px-3 text-xs border-border text-foreground bg-transparent"
        >
          <ArrowLeft className="mr-1.5 h-3 w-3" />
          Retour
        </Button>
        <Button
          size="sm"
          onClick={onNext}
          disabled={!selectedMethod}
          className="h-8 px-5 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          Confirmer le Paiement
        </Button>
      </div>
    </div>
  );
}
