"use client";

import { cn } from "@/lib/utils";
import {
  Smartphone,
  Gift,
  UserCheck,
  Wallet,
  Receipt,
  Check,
} from "lucide-react";

const steps = [
  { label: "Client", icon: Smartphone },
  { label: "Offre", icon: Gift },
  { label: "Revendeur", icon: UserCheck },
  { label: "Paiement", icon: Wallet },
  { label: "Recu", icon: Receipt },
];

interface StepperProps {
  currentStep: number;
}

export function Stepper({ currentStep }: StepperProps) {
  return (
    <div className="flex items-center justify-between gap-0.5">
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isCompleted = index < currentStep;
        const StepIcon = step.icon;

        return (
          <div key={step.label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full border-2 transition-all duration-300",
                  isCompleted &&
                    "border-primary bg-primary text-primary-foreground",
                  isActive &&
                    "border-primary bg-primary text-primary-foreground scale-105",
                  !isActive &&
                    !isCompleted &&
                    "border-border bg-card text-muted-foreground"
                )}
              >
                {isCompleted ? (
                  <Check className="h-3 w-3" />
                ) : (
                  <StepIcon className="h-3 w-3" />
                )}
              </div>
              <span
                className={cn(
                  "text-[10px] font-medium transition-colors",
                  isActive && "text-primary",
                  isCompleted && "text-foreground",
                  !isActive && !isCompleted && "text-muted-foreground"
                )}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className="mx-0.5 mb-5 h-0.5 flex-1">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    index < currentStep ? "bg-primary" : "bg-border"
                  )}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
