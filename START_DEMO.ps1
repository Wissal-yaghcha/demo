# ====================================================
# Script de lancement de la démo
# Orange Telecom - Vente Libre & Recharge
# ====================================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  DEMO LAUNCHER - Orange Telecom" -ForegroundColor Cyan
Write-Host "  Vente Libre & Recharge Platform" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Fonction pour vérifier si Node.js est installé
function Test-NodeInstalled {
    try {
        $nodeVersion = node --version
        Write-Host "[OK] Node.js detecte: $nodeVersion" -ForegroundColor Green
        return $true
    }
    catch {
        Write-Host "[ERREUR] Node.js n'est pas installe!" -ForegroundColor Red
        Write-Host "Veuillez installer Node.js depuis https://nodejs.org/" -ForegroundColor Yellow
        return $false
    }
}

# Fonction pour installer les dépendances si nécessaire
function Install-Dependencies {
    param([string]$Path, [string]$AppName)
    
    Push-Location $Path
    if (-not (Test-Path "node_modules")) {
        Write-Host "[INFO] Installation des dependances pour $AppName..." -ForegroundColor Yellow
        npm install
        if ($LASTEXITCODE -ne 0) {
            Write-Host "[ERREUR] Echec de l'installation pour $AppName" -ForegroundColor Red
            Pop-Location
            return $false
        }
    }
    else {
        Write-Host "[OK] Dependances deja installees pour $AppName" -ForegroundColor Green
    }
    Pop-Location
    return $true
}

# Vérifier Node.js
if (-not (Test-NodeInstalled)) {
    exit 1
}

Write-Host ""
Write-Host "Preparation des applications..." -ForegroundColor Cyan
Write-Host ""

# Installer les dépendances pour chaque app
$apps = @(
    @{Path="home"; Name="Home Launcher"},
    @{Path="VRFO"; Name="Vente Recharge Front Office"},
    @{Path="VRBO"; Name="Vente Recharge Back Office"},
    @{Path="VLFO"; Name="Vente Libre Front Office"},
    @{Path="VLBO"; Name="Vente Libre Back Office"}
)

foreach ($app in $apps) {
    if (-not (Install-Dependencies -Path $app.Path -AppName $app.Name)) {
        Write-Host ""
        Write-Host "[ERREUR] Impossible de continuer" -ForegroundColor Red
        exit 1
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Lancement des applications..." -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Applications disponibles sur:" -ForegroundColor White
Write-Host "  - Home Launcher:            http://localhost:3000" -ForegroundColor Cyan
Write-Host "  - Vente Recharge Front:     http://localhost:3001" -ForegroundColor Yellow
Write-Host "  - Vente Recharge Back:      http://localhost:3002" -ForegroundColor Yellow
Write-Host "  - Vente Libre Front:        http://localhost:3003" -ForegroundColor Yellow
Write-Host "  - Vente Libre Back:         http://localhost:3004" -ForegroundColor Yellow
Write-Host ""
Write-Host "Appuyez sur Ctrl+C pour arreter toutes les applications" -ForegroundColor Red
Write-Host ""

# Démarrer toutes les applications en parallèle
$jobs = @()

# Home Launcher (port 3000)
$jobs += Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd home; Write-Host '[HOME] Demarrage sur port 3000...' -ForegroundColor Cyan; npm run dev" -PassThru

Start-Sleep -Seconds 2

# VRFO (port 3001)
$jobs += Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd VRFO; Write-Host '[VRFO] Demarrage sur port 3001...' -ForegroundColor Yellow; npm run dev" -PassThru

Start-Sleep -Seconds 2

# VRBO (port 3002)
$jobs += Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd VRBO; Write-Host '[VRBO] Demarrage sur port 3002...' -ForegroundColor Yellow; npm run dev" -PassThru

Start-Sleep -Seconds 2

# VLFO (port 3003)
$jobs += Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd VLFO; Write-Host '[VLFO] Demarrage sur port 3003...' -ForegroundColor Yellow; npm run dev" -PassThru

Start-Sleep -Seconds 2

# VLBO (port 3004)
$jobs += Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd VLBO; Write-Host '[VLBO] Demarrage sur port 3004...' -ForegroundColor Yellow; npm run dev" -PassThru

Write-Host ""
Write-Host "Toutes les applications sont en cours de demarrage..." -ForegroundColor Green
Write-Host "Attendez quelques secondes puis ouvrez http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Pour arreter: fermez toutes les fenetres PowerShell ouvertes" -ForegroundColor Red
Write-Host ""

# Ouvrir automatiquement le navigateur après 8 secondes
Start-Sleep -Seconds 8
Start-Process "http://localhost:3000"

# Attendre indéfiniment
Write-Host "Appuyez sur une touche pour arreter toutes les applications..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

# Arrêter tous les processus
foreach ($job in $jobs) {
    if ($job -and !$job.HasExited) {
        Stop-Process -Id $job.Id -Force -ErrorAction SilentlyContinue
    }
}

Write-Host "Applications arretees." -ForegroundColor Green
