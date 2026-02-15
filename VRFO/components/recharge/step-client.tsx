"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Smartphone, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepClientProps {
  phoneNumber: string;
  onPhoneChange: (value: string) => void;
  onNext: () => void;
}

export function StepClient({
  phoneNumber,
  onPhoneChange,
  onNext,
}: StepClientProps) {
  const [touched, setTouched] = useState(false);

  const isValid = /^(06|07|05)\d{8}$/.test(phoneNumber.replace(/\s/g, ""));
  const showError = touched && phoneNumber.length > 0 && !isValid;
  const showSuccess = isValid;

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 10);
    const parts = digits.match(/.{1,2}/g);
    return parts ? parts.join(" ") : digits;
  };

  return (
    <div className="animate-fade-in-up">
      <Card className="border border-border shadow-sm">
        <CardContent className="p-4 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
              <Smartphone className="h-4 w-4 text-primary" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Identification du Client
              </h2>
              <p className="text-xs text-muted-foreground">
                Numero de telephone a recharger
              </p>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="phone" className="text-xs font-medium text-foreground">
              Numero de telephone
            </Label>
            <div className="relative">
              <Input
                id="phone"
                type="tel"
                placeholder="06 XX XX XX XX"
                value={formatPhone(phoneNumber)}
                onChange={(e) => {
                  onPhoneChange(e.target.value.replace(/\D/g, ""));
                  setTouched(true);
                }}
                onBlur={() => setTouched(true)}
                className={cn(
                  "h-9 pl-3 pr-8 text-sm tracking-wider transition-all",
                  showSuccess && "border-green-500 focus-visible:ring-green-500",
                  showError && "border-destructive focus-visible:ring-destructive"
                )}
              />
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2">
                {showSuccess && (
                  <CheckCircle2 className="h-4 w-4 text-green-500 animate-scale-in" />
                )}
                {showError && (
                  <AlertCircle className="h-4 w-4 text-destructive animate-scale-in" />
                )}
              </div>
            </div>
            {showError && (
              <p className="text-xs text-destructive animate-fade-in">
                Format invalide. Commencez par 05, 06 ou 07.
              </p>
            )}
          </div>

          <div className="rounded-md bg-accent/50 px-3 py-2">
            <p className="text-[11px] text-muted-foreground">
              Formats : 06 XX XX XX XX, 07 XX XX XX XX, 05 XX XX XX XX
            </p>
          </div>

          <Button
            onClick={onNext}
            disabled={!isValid}
            size="sm"
            className="w-full h-9 text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            Continuer
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
