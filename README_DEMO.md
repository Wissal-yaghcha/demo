# 🚀 Démo Platform - Orange Telecom
## Vente Libre & Recharge

Plateforme de démonstration pour les applications de vente d'Orange Telecom.

---

## 📋 Table des matières

- [Vue d'ensemble](#vue-densemble)
- [Prérequis](#prérequis)
- [Lancement rapide (5 minutes)](#lancement-rapide-5-minutes)
- [Architecture](#architecture)
- [Applications](#applications)
- [Ports utilisés](#ports-utilisés)
- [Lancement manuel](#lancement-manuel)
- [Dépannage](#dépannage)

---

## 🎯 Vue d'ensemble

Cette démo comprend **5 applications** :
- **1 Home Launcher** : Page d'accueil avec liens vers les 4 applications
- **4 Applications métier** : Front Office et Back Office pour Vente Libre et Vente Recharge

**Thème graphique** : Orange (#F97316), Blanc (#FFFFFF), Noir (#0B0B0F)

---

## ✅ Prérequis

Avant de lancer la démo, assurez-vous d'avoir :

- **Node.js** version 18.x ou supérieure ([Télécharger](https://nodejs.org/))
- **npm** ou **pnpm** (npm est installé avec Node.js)
- **Ports disponibles** : 3000, 3001, 3002, 3003, 3004

### Vérification

```bash
# Vérifier Node.js
node --version

# Vérifier npm
npm --version
```

---

## 🚀 Lancement rapide (5 minutes)

### Windows (PowerShell)

1. Ouvrez PowerShell dans le dossier `demo/`
2. Exécutez :

```powershell
.\START_DEMO.ps1
```

### macOS / Linux (Bash)

1. Ouvrez un terminal dans le dossier `demo/`
2. Rendez le script exécutable et lancez-le :

```bash
chmod +x START_DEMO.sh
./START_DEMO.sh
```

### ✨ Que fait le script ?

1. ✅ Vérifie que Node.js est installé
2. 📦 Installe automatiquement les dépendances de chaque application (si nécessaire)
3. 🚀 Lance les 5 applications en parallèle sur leurs ports respectifs
4. 🌐 Ouvre automatiquement votre navigateur sur http://localhost:3000
5. ⏳ Attendez ~10-15 secondes que toutes les apps démarrent

### 🛑 Arrêter la démo

- **Windows** : Fermez les fenêtres PowerShell ou appuyez sur `Ctrl+C` dans chacune
- **Linux/Mac** : Appuyez sur `Ctrl+C` dans le terminal

---

## 🏗️ Architecture

```
demo/
├── home/                    # 🏠 Home Launcher (Vite + React + TypeScript)
├── VRFO/                    # Vente Recharge Front Office (Next.js)
├── VRBO/                    # Vente Recharge Back Office (Next.js)
├── VLFO/                    # Vente Libre Front Office (Next.js)
├── VLBO/                    # Vente Libre Back Office (Next.js)
├── START_DEMO.ps1           # Script de lancement Windows
├── START_DEMO.sh            # Script de lancement Linux/Mac
└── README_DEMO.md           # Ce fichier
```

---

## 📱 Applications

### 1. Home Launcher
- **Description** : Page d'accueil avec 4 cartes cliquables
- **Stack** : Vite + React + TypeScript
- **Port** : 3000
- **URL** : http://localhost:3000

### 2. Vente Recharge - Front Office (VRFO)
- **Description** : Interface client pour la vente de recharges téléphoniques
- **Stack** : Next.js + React + TypeScript
- **Port** : 3001
- **URL** : http://localhost:3001

### 3. Vente Recharge - Back Office (VRBO)
- **Description** : Tableau de bord administrateur pour gérer les recharges
- **Stack** : Next.js + React + TypeScript
- **Port** : 3002
- **URL** : http://localhost:3002

### 4. Vente Libre - Front Office (VLFO)
- **Description** : Interface client pour la vente de terminaux mobiles
- **Stack** : Next.js + React + TypeScript
- **Port** : 3003
- **URL** : http://localhost:3003

### 5. Vente Libre - Back Office (VLBO)
- **Description** : Tableau de bord administrateur pour gérer les ventes de terminaux
- **Stack** : Next.js + React + TypeScript
- **Port** : 3004
- **URL** : http://localhost:3004

---

## 🔌 Ports utilisés

| Application | Port | URL |
|------------|------|-----|
| Home Launcher | 3000 | http://localhost:3000 |
| VRFO | 3001 | http://localhost:3001 |
| VRBO | 3002 | http://localhost:3002 |
| VLFO | 3003 | http://localhost:3003 |
| VLBO | 3004 | http://localhost:3004 |

**Note** : Les ports sont configurés via les fichiers `.env.local` dans chaque dossier d'application.

---

## ⚙️ Lancement manuel

Si vous préférez lancer les applications une par une :

### Home Launcher

```bash
cd home
npm install
npm run dev
```

### Vente Recharge Front Office

```bash
cd VRFO
npm install
npm run dev
```

### Vente Recharge Back Office

```bash
cd VRBO
npm install
npm run dev
```

### Vente Libre Front Office

```bash
cd VLFO
npm install
npm run dev
```

### Vente Libre Back Office

```bash
cd VLBO
npm install
npm run dev
```

---

## 🔧 Dépannage

### Problème : Port déjà utilisé

**Symptôme** : Erreur `EADDRINUSE` ou `Port 3000 is already in use`

**Solution** :
1. Identifiez le processus qui utilise le port :

**Windows** :
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Linux/Mac** :
```bash
lsof -i :3000
kill -9 <PID>
```

2. Relancez l'application

### Problème : `npm install` échoue

**Symptôme** : Erreurs lors de l'installation des dépendances

**Solutions** :
1. Supprimez le cache npm :
```bash
npm cache clean --force
```

2. Supprimez `node_modules` et réinstallez :
```bash
rm -rf node_modules package-lock.json
npm install
```

3. Utilisez pnpm à la place :
```bash
npm install -g pnpm
pnpm install
pnpm run dev
```

### Problème : Script PowerShell bloqué

**Symptôme** : `cannot be loaded because running scripts is disabled`

**Solution** : Autorisez l'exécution des scripts (une seule fois) :
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Problème : Page blanche ou erreur 404

**Solutions** :
1. Attendez 10-15 secondes que l'application démarre complètement
2. Rafraîchissez la page (F5)
3. Vérifiez les logs dans la console du terminal
4. Vérifiez qu'aucune erreur TypeScript n'apparaît

### Problème : Boutons du Home Launcher ne fonctionnent pas

**Symptôme** : Cliquer sur "Ouvrir" ne fait rien

**Solutions** :
1. Vérifiez que les 4 applications sont bien lancées
2. Vérifiez dans les terminaux qu'il n'y a pas d'erreurs
3. Testez manuellement les URLs (http://localhost:3001, etc.)
4. Vérifiez que les fichiers `.env.local` sont présents dans chaque dossier

---

## 📞 Support

Pour toute question ou problème :
- Vérifiez d'abord la section [Dépannage](#dépannage)
- Consultez les logs dans les terminaux
- Vérifiez que Node.js est à jour (v18+)

---

## 🎨 Thème et Design

### Palette de couleurs

- **Orange principal** : `#F97316`
- **Noir** : `#0B0B0F`
- **Blanc** : `#FFFFFF`
- **Gris** : `#6B7280`

### Composants

- Cartes avec effet hover
- Badges colorés (Front Office / Back Office)
- Logo Orange Telecom personnalisé
- Design responsive (mobile-friendly)

---

## 📝 Notes techniques

### Next.js Apps (VRFO, VRBO, VLFO, VLBO)

- Utilisent `next dev --turbo` pour un démarrage rapide
- Ports configurés via `PORT=xxxx` dans `.env.local`
- Hot reload activé

### Home Launcher

- Construit avec Vite pour un démarrage ultra-rapide
- React 18 + TypeScript
- CSS vanilla pour un contrôle total du design
- Aucune dépendance lourde

---

## ✅ Checklist avant présentation

- [ ] Node.js installé (v18+)
- [ ] Ports 3000-3004 disponibles
- [ ] `npm install` exécuté dans chaque dossier (ou via script)
- [ ] Les 5 applications démarrent sans erreur
- [ ] Le navigateur s'ouvre automatiquement sur http://localhost:3000
- [ ] Les 4 boutons ouvrent correctement les applications
- [ ] Design cohérent (orange, blanc, noir)

---

## 🎉 Bonne démonstration !

Tout est prêt. Lancez `START_DEMO.ps1` (Windows) ou `START_DEMO.sh` (Linux/Mac) et profitez de la démo !

---

**Orange Telecom** © 2026 - Plateforme de démonstration
