@echo off
echo ==========================================
echo CONFIGURANT REPOSITORI GIT DEL SIMULADOR
echo ==========================================
echo.

git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] No es troba 'git'. Assegura't que l'has instal·lat i has reiniciat l'ordinador o la terminal.
    pause
    exit /b
)

echo 1. Inicialitzant Git...
git init

echo 2. Afegint fitxers...
git add .

echo 3. Creant primer commit...
git commit -m "Versio Inicial del Simulador - Revolucio Cubana"

echo 4. Renombran branca a 'main'...
git branch -M main

echo.
echo ==========================================
echo REPOSITORI LOCAL LLEST!
echo ==========================================
echo Ara has de:
echo 1. Anar a GitHub.com i crear un 'New Repository'.
echo 2. Copiar les comandes que surten a '...or push an existing repository from the command line'.
echo 3. Enganxar-les aqui sota o en una nova terminal.
echo ==========================================
echo.
cmd /k
