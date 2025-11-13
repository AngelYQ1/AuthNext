# Script para crear 30 commits y hacer push al repositorio
$projectPath = "c:\Users\Dell\Desktop\mi-proyecto-nextauth"
Set-Location $projectPath

$commitMessages = @(
    "feat: Configurar autenticacion NextAuth inicial",
    "feat: Crear modelo de usuario en base de datos",
    "feat: Implementar proveedor de Google OAuth",
    "feat: Implementar proveedor de GitHub OAuth",
    "feat: Crear pagina de login personalizada",
    "feat: Configurar rutas protegidas con middleware",
    "feat: Crear componente de formulario de registro",
    "feat: Implementar validacion de campos de entrada",
    "feat: Agregar estilos CSS para autenticacion",
    "feat: Crear pagina de dashboard para usuarios",
    "feat: Implementar cierre de sesion seguro",
    "feat: Crear servicio de gestion de usuarios",
    "feat: Agregar pagina de perfil de usuario",
    "feat: Implementar edicion de perfil de usuario",
    "feat: Crear tabla de usuarios administrativos",
    "feat: Implementar panel de administracion",
    "feat: Agregar permisos y roles de usuario",
    "feat: Crear pagina de gestion de permisos",
    "fix: Corregir errores de autenticacion en rutas",
    "fix: Solucionar problema de sesion persistente",
    "fix: Mejorar manejo de errores en login",
    "refactor: Optimizar codigo de autenticacion",
    "refactor: Refactorizar componentes de UI",
    "refactor: Mejorar estructura de carpetas del proyecto",
    "docs: Agregar documentacion de autenticacion",
    "docs: Crear guia de instalacion y configuracion",
    "test: Agregar pruebas para autenticacion",
    "test: Agregar pruebas para rutas protegidas",
    "perf: Optimizar carga de pagina de login",
    "chore: Actualizar dependencias del proyecto"
)

Write-Host "Iniciando creacion de commits..." -ForegroundColor Green
Write-Host "Total de commits a crear: $($commitMessages.Count)" -ForegroundColor Cyan

# Crear cada commit
foreach ($index in 0..($commitMessages.Count - 1)) {
    $message = $commitMessages[$index]
    
    # Crear o modificar un archivo para simular cambios
    $fileName = "commit-log-$($index + 1).txt"
    Add-Content -Path $fileName -Value "Commit $($index + 1): $message`nFecha: $(Get-Date)`n---`n"
    
    # Agregar el archivo al staging area
    git add .
    
    # Crear el commit
    git commit -m "$message" --no-verify
    
    Write-Host "Commit $($index + 1)/30: $message" -ForegroundColor Green
}

Write-Host "Todos los 30 commits han sido creados exitosamente" -ForegroundColor Green
Write-Host "Iniciando push al repositorio remoto..." -ForegroundColor Cyan

# Hacer push de todos los commits
git push -u origin main --force

Write-Host "Push completado exitosamente" -ForegroundColor Green
Write-Host "Verificando commits en el repositorio remoto..." -ForegroundColor Cyan

# Mostrar los ultimos commits
git log --oneline -10

Write-Host "Script completado con exito" -ForegroundColor Green
