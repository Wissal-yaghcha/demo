"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Wifi,
  Phone,
  Zap,
  ArrowLeft,
  Clock,
  Plus,
  Minus,
  Check,
} from "lucide-react";

export interface Offer {
  id: string;
  name: string;
  type: "internet" | "voix" | "combine";
  price: number;
  validity: string;
  description: string;
  popular?: boolean;
}

const offers: Offer[] = [
  {
    id: "1",
    name: "Recharge 5 DH",
    type: "internet",
    price: 5,
    validity: "24h",
    description: "Recharge internet basique",
  },
  {
    id: "2",
    name: "Recharge 10 DH",
    type: "internet",
    price: 10,
    validity: "48h",
    description: "1 Go de data internet",
  },
  {
    id: "3",
    name: "Recharge 20 DH",
    type: "voix",
    price: 20,
    validity: "7 jours",
    description: "30 min appels + 500 Mo",
    popular: true,
  },
  {
    id: "4",
    name: "Recharge 30 DH",
    type: "voix",
    price: 30,
    validity: "7 jours",
    description: "1h appels + 1 Go data",
  },
  {
    id: "5",
    name: "Recharge 50 DH",
    type: "combine",
    price: 50,
    validity: "30 jours",
    description: "2h appels + 5 Go + SMS",
    popular: true,
  },
  {
    id: "6",
    name: "Recharge 100 DH",
    type: "combine",
    price: 100,
    validity: "30 jours",
    description: "5h appels + 10 Go",
    popular: true,
  },
];

const typeConfig = {
  internet: {
    icon: Wifi,
    label: "Internet",
    color: "bg-blue-50 text-blue-700 border-blue-200",
  },
  voix: {
    icon: Phone,
    label: "Voix",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  combine: {
    icon: Zap,
    label: "Combine",
    color: "bg-primary/10 text-accent-foreground border-primary/20",
  },
};

interface StepOffreProps {
  selectedOffer: Offer | null;
  quantity: number;
  onSelect: (offer: Offer) => void;
  onQuantityChange: (qty: number) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepOffre({
  selectedOffer,
  quantity,
  onSelect,
  onQuantityChange,
  onNext,
  onBack,
}: StepOffreProps) {
  const handleSelect = (offer: Offer) => {
    onSelect(offer);
    if (!selectedOffer || selectedOffer.id !== offer.id) {
      onQuantityChange(1);
    }
  };

  const totalPrice = selectedOffer ? selectedOffer.price * quantity : 0;

  return (
    <div className="animate-fade-in-up space-y-4">
      <div>
        <h2 className="text-sm font-semibold text-foreground">
          Selection de l{"'"}Offre
        </h2>
        <p className="text-xs text-muted-foreground">
          Choisissez la recharge souhaitee
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {offers.map((offer) => {
          const config = typeConfig[offer.type];
          const TypeIcon = config.icon;
          const isSelected = selectedOffer?.id === offer.id;

          return (
            <Card
              key={offer.id}
              className={cn(
                "group relative cursor-pointer border transition-all duration-200 hover:shadow-sm",
                isSelected
                  ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                  : "border-border hover:border-primary/40"
              )}
              onClick={() => handleSelect(offer)}
            >
              {offer.popular && (
                <div className="absolute -top-2 right-2">
                  <Badge className="bg-primary text-primary-foreground text-[9px] px-1.5 py-0 font-medium">
                    Top
                  </Badge>
                </div>
              )}
              <CardContent className="p-3">
                <div className="flex items-center gap-1.5 mb-2">
                  <div
                    className={cn(
                      "flex h-6 w-6 items-center justify-center rounded border",
                      config.color
                    )}
                  >
                    <TypeIcon className="h-3 w-3" />
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-[9px] px-1 py-0 border leading-tight",
                      config.color
                    )}
                  >
                    {config.label}
                  </Badge>
                </div>

                <div className="flex items-baseline gap-0.5">
                  <span className="text-lg font-bold text-foreground">
                    {offer.price}
                  </span>
                  <span className="text-[11px] text-muted-foreground">DH</span>
                </div>

                <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
                  {offer.description}
                </p>

                <div className="mt-2 flex items-center justify-between">
                  <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                    <Clock className="h-2.5 w-2.5" />
                    {offer.validity}
                  </span>
                  {isSelected && (
                    <div className="flex h-4 w-4 items-center justify-center rounded-full bg-primary animate-scale-in">
                      <Check className="h-2.5 w-2.5 text-primary-foreground" />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quantity controls */}
      {selectedOffer && (
        <div className="animate-fade-in-up rounded-lg border border-primary/20 bg-primary/5 px-3 py-2.5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-foreground">
                {selectedOffer.name}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {selectedOffer.price} DH x {quantity}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-md border border-border bg-card overflow-hidden">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onQuantityChange(Math.max(quantity - 1, 1));
                  }}
                  disabled={quantity <= 1}
                  className="flex h-7 w-7 items-center justify-center text-foreground hover:bg-muted transition-colors disabled:opacity-30"
                  aria-label="Reduire la quantite"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="flex h-7 w-8 items-center justify-center border-x border-border text-xs font-bold text-foreground tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onQuantityChange(Math.min(quantity + 1, 99));
                  }}
                  disabled={quantity >= 99}
                  className="flex h-7 w-7 items-center justify-center text-foreground hover:bg-muted transition-colors disabled:opacity-30"
                  aria-label="Augmenter la quantite"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>

              <p className="text-sm font-bold text-primary tabular-nums">
                {totalPrice} DH
              </p>
            </div>
          </div>
        </div>
      )}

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
          disabled={!selectedOffer}
          className="flex-1 h-8 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          Continuer
          {selectedOffer && (
            <span className="ml-1.5 opacity-80">
              &mdash; {totalPrice} DH
            </span>
          )}
        </Button>
      </div>
    </div>
  );
}
