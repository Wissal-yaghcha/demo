export interface Recharge {
  id: string
  categorie: string
  libelleRecharge: string
  libellePromo: string
  dateDebut: string
  dateFin: string
  tarif: number
  codeSirio: string
  visibilite: {
    enVente: boolean
    cumulable: boolean
    cc: boolean
    posd: boolean
    posi: boolean
    ivr: boolean
  }
}

export interface Compatibilite {
  id: string
  rechargeId: string
  libelleRecharge: string
  forfait: string
  type: string
}

export interface ImportRow {
  id: string
  donneeImportee: Recharge
  donneeExistante: Recharge | null
  statut: "ajouter" | "modifier" | "inchangee"
  selected: boolean
}

export interface ImportReport {
  recharges: ImportRow[]
  compatibilites: Compatibilite[]
  totalAjouter: number
  totalModifier: number
  totalInchangee: number
}
