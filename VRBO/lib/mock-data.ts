import type { Recharge, Compatibilite } from "./types"

export const mockRecharges: Recharge[] = [
  {
    id: "1",
    categorie: "Internet",
    libelleRecharge: "Pass Internet 1Go",
    libellePromo: "Promo Ete 2026",
    dateDebut: "2026-01-15",
    dateFin: "2026-06-30",
    tarif: 200,
    codeSirio: "INT-001",
    visibilite: { enVente: true, cumulable: true, cc: true, posd: false, posi: true, ivr: false },
  },
  {
    id: "2",
    categorie: "Voix",
    libelleRecharge: "Pack Appels 2H",
    libellePromo: "",
    dateDebut: "2026-02-01",
    dateFin: "2026-12-31",
    tarif: 500,
    codeSirio: "VOX-002",
    visibilite: { enVente: true, cumulable: false, cc: true, posd: true, posi: true, ivr: true },
  },
  {
    id: "3",
    categorie: "Mixte",
    libelleRecharge: "Forfait Mixte 5Go+3H",
    libellePromo: "Black Friday",
    dateDebut: "2025-11-20",
    dateFin: "2025-12-31",
    tarif: 1500,
    codeSirio: "MIX-003",
    visibilite: { enVente: false, cumulable: false, cc: true, posd: false, posi: false, ivr: true },
  },
  {
    id: "4",
    categorie: "SMS",
    libelleRecharge: "Pack SMS 100",
    libellePromo: "Promo Rentrée",
    dateDebut: "2026-09-01",
    dateFin: "2026-10-31",
    tarif: 100,
    codeSirio: "SMS-004",
    visibilite: { enVente: true, cumulable: true, cc: false, posd: true, posi: false, ivr: false },
  },
  {
    id: "5",
    categorie: "Internet",
    libelleRecharge: "Pass Internet 5Go",
    libellePromo: "",
    dateDebut: "2026-03-01",
    dateFin: "2026-08-31",
    tarif: 800,
    codeSirio: "INT-005",
    visibilite: { enVente: true, cumulable: false, cc: true, posd: true, posi: true, ivr: true },
  },
  {
    id: "6",
    categorie: "Voix",
    libelleRecharge: "Pack Illimité Weekend",
    libellePromo: "Offre Spéciale",
    dateDebut: "2026-01-01",
    dateFin: "2026-03-31",
    tarif: 300,
    codeSirio: "VOX-006",
    visibilite: { enVente: true, cumulable: true, cc: true, posd: false, posi: true, ivr: false },
  },
  {
    id: "7",
    categorie: "Internet",
    libelleRecharge: "Pass Internet 10Go",
    libellePromo: "",
    dateDebut: "2026-04-01",
    dateFin: "2026-12-31",
    tarif: 1200,
    codeSirio: "INT-007",
    visibilite: { enVente: true, cumulable: false, cc: false, posd: true, posi: true, ivr: true },
  },
  {
    id: "8",
    categorie: "Mixte",
    libelleRecharge: "Pack Tout-en-un",
    libellePromo: "Promo Nouvel An",
    dateDebut: "2025-12-25",
    dateFin: "2026-01-31",
    tarif: 2000,
    codeSirio: "MIX-008",
    visibilite: { enVente: false, cumulable: true, cc: true, posd: true, posi: false, ivr: false },
  },
]

export const mockCompatibilites: Compatibilite[] = [
  { id: "c1", rechargeId: "1", libelleRecharge: "Pass Internet 1Go", forfait: "Forfait Liberté", type: "Compatible" },
  { id: "c2", rechargeId: "1", libelleRecharge: "Pass Internet 1Go", forfait: "Forfait Premium", type: "Compatible" },
  { id: "c3", rechargeId: "2", libelleRecharge: "Pack Appels 2H", forfait: "Forfait Liberté", type: "Compatible" },
  { id: "c4", rechargeId: "2", libelleRecharge: "Pack Appels 2H", forfait: "Forfait Standard", type: "Exclusif" },
  { id: "c5", rechargeId: "3", libelleRecharge: "Forfait Mixte 5Go+3H", forfait: "Forfait Premium", type: "Compatible" },
  { id: "c6", rechargeId: "5", libelleRecharge: "Pass Internet 5Go", forfait: "Forfait Liberté", type: "Compatible" },
  { id: "c7", rechargeId: "5", libelleRecharge: "Pass Internet 5Go", forfait: "Forfait Standard", type: "Compatible" },
  { id: "c8", rechargeId: "7", libelleRecharge: "Pass Internet 10Go", forfait: "Forfait Premium", type: "Exclusif" },
]

export const mockKpi = {
  totalRecharges: 8,
  rechargesActives: 6,
  offresExpirees: 2,
}

export const mockChartData = [
  { name: "Internet", count: 3, revenue: 2200 },
  { name: "Voix", count: 2, revenue: 800 },
  { name: "Mixte", count: 2, revenue: 3500 },
  { name: "SMS", count: 1, revenue: 100 },
]

export const mockDonutData = [
  { name: "Actives", value: 6, fill: "hsl(22, 95%, 55%)" },
  { name: "Expirées", value: 2, fill: "hsl(0, 0%, 80%)" },
]
