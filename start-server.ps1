# Script para iniciar servidor HTTP em PowerShell
$port = 8000
$baseDirectory = Get-Location

Write-Host "═════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "  🎙️  SERVIDOR SONOCLINICA INICIADO!" -ForegroundColor Green
Write-Host "════════════════════════════════════════════=" -ForegroundColor Cyan
Write-Host ""
Write-Host "Pasta: $baseDirectory" -ForegroundColor Yellow
Write-Host "Porta: $port" -ForegroundColor Yellow
Write-Host ""
Write-Host "📱 LINKS DE ACESSO:" -ForegroundColor Green
Write-Host "  🌐 Localhost: http://localhost:$port/index.html" -ForegroundColor Cyan
Write-Host "  🌐 Link Instagram: http://localhost:$port/instagram-link.html" -ForegroundColor Magenta
Write-Host ""
Write-Host "📄 Outras páginas:" -ForegroundColor Green
Write-Host "  • Teste Animação: http://localhost:$port/test-scroll-animation.html" -ForegroundColor Gray
Write-Host ""
Write-Host "⏹️  Pressione CTRL+C para parar o servidor" -ForegroundColor Yellow
Write-Host "════════════════════════════════════════════=" -ForegroundColor Cyan
Write-Host ""

# Cria um listener HTTP
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()

Write-Host "✓ Servidor iniciado. Aguardando requisições..." -ForegroundColor Green
Write-Host ""

while ($listener.IsListening)
{
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response

    # Obtém o caminho do arquivo
    $filePath = $request.Url.LocalPath
    if ($filePath -eq "/" -or $filePath -eq "") { $filePath = "/index.html" }
    
    $fullPath = Join-Path $baseDirectory ($filePath -replace "^/", "")

    # Log da requisição
    Write-Host "📨 Requisição: $($request.Url.LocalPath)" -ForegroundColor Yellow

    if (Test-Path $fullPath -PathType Leaf)
    {
        $content = [System.IO.File]::ReadAllBytes($fullPath)
        
        # Define o Content-Type
        $extension = [System.IO.Path]::GetExtension($fullPath)
        $contentType = switch ($extension) {
            ".html" { "text/html; charset=utf-8" }
            ".css" { "text/css" }
            ".js" { "application/javascript" }
            ".jpg" { "image/jpeg" }
            ".jpeg" { "image/jpeg" }
            ".png" { "image/png" }
            ".svg" { "image/svg+xml" }
            ".gif" { "image/gif" }
            default { "text/plain" }
        }

        $response.ContentType = $contentType
        $response.ContentLength64 = $content.Length
        $response.OutputStream.Write($content, 0, $content.Length)
        
        Write-Host "  ✓ Respondido com sucesso ($contentType)" -ForegroundColor Green
    }
    else
    {
        $response.StatusCode = 404
        $response.ContentType = "text/plain; charset=utf-8"
        $errorMsg = [System.Text.Encoding]::UTF8.GetBytes("Arquivo não encontrado: $filePath`r`nCaminho procurado: $fullPath")
        $response.OutputStream.Write($errorMsg, 0, $errorMsg.Count)
        
        Write-Host "  ✗ Não encontrado: $fullPath" -ForegroundColor Red
    }

    $response.OutputStream.Close()
}
