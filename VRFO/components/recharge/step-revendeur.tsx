"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  UserCheck,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
  Wallet,
} from "lucide-react";

interface StepRevendeurProps {
  revendeurNumber: string;
  revendeurPin: string;
  onRevendeurNumberChange: (value: string) => void;
  onRevendeurPinChange: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepRevendeur({
  revendeurNumber,
  revendeurPin,
  onRevendeurNumberChange,
  onRevendeurPinChange,
  onNext,
  onBack,
}: StepRevendeurProps) {
  const [showPin, setShowPin] = useState(false);

  const isValid = revendeurNumber.length >= 6 && revendeurPin.length >= 4;
  const solde = 45230;

  return (
    <div className="animate-fade-in-up space-y-4">
      <Card className="border border-border shadow-sm">
        <CardContent className="p-4 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
              <UserCheck className="h-4 w-4 text-primary" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Informations Revendeur
              </h2>
              <p className="text-xs text-muted-foreground">
                Authentifiez-vous pour valider
              </p>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="revendeur-number" className="text-xs font-medium text-foreground">
              Numero Revendeur
            </Label>
            <Input
              id="revendeur-number"
              type="text"
              placeholder="REV-XXXXXX"
              value={revendeurNumber}
              onChange={(e) => onRevendeurNumberChange(e.target.value)}
              className="h-9 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="revendeur-pin" className="text-xs font-medium text-foreground">
              Code PIN
            </Label>
            <div className="relative">
              <Input
                id="revendeur-pin"
                type={showPin ? "text" : "password"}
                placeholder="****"
                value={revendeurPin}
                onChange={(e) =>
                  onRevendeurPinChange(
                    e.target.value.replace(/\D/g, "").slice(0, 6)
                  )
                }
                className="h-9 text-sm pr-9"
                maxLength={6}
              />
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showPin ? "Masquer le PIN" : "Afficher le PIN"}
              >
                {showPin ? (
                  <EyeOff className="h-3.5 w-3.5" />
                ) : (
                  <Eye className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Balance */}
          <div className="rounded-lg border border-primary/20 bg-primary/5 px-3 py-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Wallet className="h-4 w-4 text-primary" />
                <span className="text-xs font-medium text-foreground">
                  Solde Disponible
                </span>
              </div>
              <span className="text-base font-bold text-primary">
                {solde.toLocaleString("fr-FR")} DH
              </span>
            </div>
          </div>

          {/* Security */}
          <div className="flex items-start gap-1.5 rounded-md bg-muted px-2.5 py-2">
            <ShieldCheck className="h-3.5 w-3.5 text-muted-foreground mt-0.5 shrink-0" />
            <p className="text-[11px] text-muted-foreground">
              Connexion securisee SSL. Vos informations sont protegees.
            </p>
          </div>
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
          disabled={!isValid}
          className="flex-1 h-8 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          Continuer
        </Button>
      </div>
    </div>
  );
}
