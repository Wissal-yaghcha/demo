#!/bin/bash

# ====================================================
# Script de lancement de la démo
# Orange Telecom - Vente Libre & Recharge
# ====================================================

echo "========================================"
echo "  DEMO LAUNCHER - Orange Telecom"
echo "  Vente Libre & Recharge Platform"
echo "========================================"
echo ""

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Fonction pour vérifier si Node.js est installé
check_node() {
    if command -v node &> /dev/null; then
        NODE_VERSION=$(node --version)
        echo -e "${GREEN}[OK] Node.js détecté: $NODE_VERSION${NC}"
        return 0
    else
        echo -e "${RED}[ERREUR] Node.js n'est pas installé!${NC}"
        echo -e "${YELLOW}Veuillez installer Node.js depuis https://nodejs.org/${NC}"
        return 1
    fi
}

# Fonction pour installer les dépendances
install_deps() {
    local path=$1
    local name=$2
    
    cd "$path"
    if [ ! -d "node_modules" ]; then
        echo -e "${YELLOW}[INFO] Installation des dépendances pour $name...${NC}"
        npm install
        if [ $? -ne 0 ]; then
            echo -e "${RED}[ERREUR] Échec de l'installation pour $name${NC}"
            cd ..
            return 1
        fi
    else
        echo -e "${GREEN}[OK] Dépendances déjà installées pour $name${NC}"
    fi
    cd ..
    return 0
}

# Vérifier Node.js
if ! check_node; then
    exit 1
fi

echo ""
echo "Préparation des applications..."
echo ""

# Installer les dépendances
install_deps "home" "Home Launcher" || exit 1
install_deps "VRFO" "Vente Recharge Front Office" || exit 1
install_deps "VRBO" "Vente Recharge Back Office" || exit 1
install_deps "VLFO" "Vente Libre Front Office" || exit 1
install_deps "VLBO" "Vente Libre Back Office" || exit 1

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  Lancement des applications...${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo "Applications disponibles sur:"
echo -e "${CYAN}  - Home Launcher:            http://localhost:3000${NC}"
echo -e "${YELLOW}  - Vente Recharge Front:     http://localhost:3001${NC}"
echo -e "${YELLOW}  - Vente Recharge Back:      http://localhost:3002${NC}"
echo -e "${YELLOW}  - Vente Libre Front:        http://localhost:3003${NC}"
echo -e "${YELLOW}  - Vente Libre Back:         http://localhost:3004${NC}"
echo ""
echo -e "${RED}Appuyez sur Ctrl+C pour arrêter toutes les applications${NC}"
echo ""

# Fonction de nettoyage
cleanup() {
    echo ""
    echo -e "${YELLOW}Arrêt de toutes les applications...${NC}"
    kill $(jobs -p) 2>/dev/null
    echo -e "${GREEN}Applications arrêtées.${NC}"
    exit 0
}

trap cleanup INT TERM

# Démarrer toutes les applications en arrière-plan
cd home && npm run dev &
sleep 2

cd ../VRFO && npm run dev &
sleep 2

cd ../VRBO && npm run dev &
sleep 2

cd ../VLFO && npm run dev &
sleep 2

cd ../VLBO && npm run dev &
sleep 2

cd ..

echo ""
echo -e "${GREEN}Toutes les applications sont en cours de démarrage...${NC}"
echo -e "${CYAN}Attendez quelques secondes puis ouvrez http://localhost:3000${NC}"
echo ""

# Ouvrir le navigateur (si disponible)
sleep 8
if command -v xdg-open &> /dev/null; then
    xdg-open "http://localhost:3000" &> /dev/null
elif command -v open &> /dev/null; then
    open "http://localhost:3000" &> /dev/null
fi

# Attendre indéfiniment
wait
