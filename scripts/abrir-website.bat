@echo off
echo.
echo ========================================
echo   Abriendo armon.ia website...
echo ========================================
echo.

cd /d "%~dp0public"

if exist "index.html" (
    echo Archivo encontrado. Abriendo en navegador...
    start "" "index.html"
    echo.
    echo Listo! El sitio deberia abrirse en tu navegador.
) else (
    echo ERROR: No se encuentra index.html
    echo Ruta actual: %CD%
)

echo.
pause
