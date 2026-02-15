"use client";

import { useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Download,
  RotateCcw,
  Smartphone,
  Gift,
  Wallet,
  Calendar,
  Clock,
  Hash,
} from "lucide-react";
import type { Offer } from "./step-offre";

type PaymentMethod = "carte" | "especes" | "cheque";

interface StepRecuProps {
  phoneNumber: string;
  offer: Offer;
  quantity: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  onBack: () => void;
  onReset: () => void;
}

const methodLabels: Record<PaymentMethod, string> = {
  carte: "Carte Bancaire",
  especes: "Especes",
  cheque: "Cheque",
};

export function StepRecu({
  phoneNumber,
  offer,
  quantity,
  totalAmount,
  paymentMethod,
  onBack,
  onReset,
}: StepRecuProps) {
  const now = new Date();
  const transactionId = `TXN-${Date.now().toString(36).toUpperCase()}`;
  const receiptRef = useRef<HTMLDivElement>(null);

  const formatPhone = (value: string) => {
    const parts = value.match(/.{1,2}/g);
    return parts ? parts.join(" ") : value;
  };

  const handleDownloadPdf = useCallback(async () => {
    const el = receiptRef.current;
    if (!el) return;
    const { default: html2canvas } = await import("html2canvas");
    const canvas = await html2canvas(el, {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
    });
    const { default: jsPDF } = await import("jspdf");
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 10, pdfWidth, pdfHeight);
    pdf.save(`recu-${transactionId}.pdf`);
  }, [transactionId]);

  return (
    <div className="animate-fade-in-up space-y-4">
      {/* Receipt card */}
      <div ref={receiptRef}>
        <Card className="border border-border shadow-sm overflow-hidden">
          <div className="bg-foreground px-4 py-2.5 text-center">
            <h3 className="text-sm font-bold text-background">
              RechargeExpress
            </h3>
            <p className="text-[10px] text-background/60">Recu de Transaction</p>
          </div>

          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Hash className="h-3 w-3" />
                <span className="font-mono text-[10px]">{transactionId}</span>
              </div>
              <Badge className="bg-green-100 text-green-800 border-green-200 hover:bg-green-100 text-[10px] px-1.5 py-0">
                Succes
              </Badge>
            </div>

            <Separator />

            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <Smartphone className="h-3 w-3 text-primary" />
                <span className="text-xs font-semibold text-foreground">Client</span>
              </div>
              <div className="ml-5 rounded-md bg-muted px-2.5 py-1.5">
                <p className="text-sm font-bold text-foreground tracking-wider font-mono">
                  {formatPhone(phoneNumber)}
                </p>
              </div>
            </div>

            <Separator />

            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <Gift className="h-3 w-3 text-primary" />
                <span className="text-xs font-semibold text-foreground">Offre</span>
              </div>
              <div className="ml-5 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">Nom</span>
                  <span className="text-[11px] font-semibold text-foreground">{offer.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">Description</span>
                  <span className="text-[11px] text-foreground text-right max-w-[180px]">{offer.description}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">Validite</span>
                  <span className="text-[11px] text-foreground">{offer.validity}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">Prix unitaire</span>
                  <span className="text-[11px] text-foreground">{offer.price.toLocaleString("fr-FR")} DH</span>
                </div>
                {quantity > 1 && (
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-muted-foreground">Quantite</span>
                    <span className="text-[11px] font-semibold text-foreground">x{quantity}</span>
                  </div>
                )}
                <div className="flex items-center justify-between pt-1 border-t border-dashed border-border">
                  <span className="text-[11px] text-muted-foreground">Total</span>
                  <span className="text-sm font-bold text-primary">{totalAmount.toLocaleString("fr-FR")} DH</span>
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <Wallet className="h-3 w-3 text-primary" />
                <span className="text-xs font-semibold text-foreground">Paiement</span>
              </div>
              <div className="ml-5 flex items-center justify-between">
                <span className="text-[11px] text-muted-foreground">{methodLabels[paymentMethod]}</span>
                <span className="text-[11px] font-semibold text-foreground">{totalAmount.toLocaleString("fr-FR")} DH</span>
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>{now.toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" })}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</span>
              </div>
            </div>
          </CardContent>

          <div className="border-t border-dashed border-border px-4 py-2 bg-muted/50 text-center">
            <p className="text-[9px] text-muted-foreground">
              Merci pour votre confiance. Ce recu fait office de preuve de transaction.
            </p>
          </div>
        </Card>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-2">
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
          variant="outline"
          size="sm"
          onClick={handleDownloadPdf}
          className="h-8 px-3 text-xs border-foreground text-foreground hover:bg-foreground hover:text-background bg-transparent"
        >
          <Download className="mr-1.5 h-3 w-3" />
          Telecharger PDF
        </Button>
        <Button
          size="sm"
          onClick={onReset}
          className="h-8 px-3 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <RotateCcw className="mr-1.5 h-3 w-3" />
          Nouvelle Recharge
        </Button>
      </div>
    </div>
  );
}
