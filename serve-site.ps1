$ErrorActionPreference = "Stop"

$root = (Resolve-Path $PSScriptRoot).Path.TrimEnd([IO.Path]::DirectorySeparatorChar)
$prefix = "http://127.0.0.1:8080/"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)

try {
  $listener.Start()
} catch {
  Write-Error "Could not start the local site on port 8080. The port may already be in use. $($_.Exception.Message)"
  exit 1
}

$contentTypes = @{
  ".css" = "text/css; charset=utf-8"
  ".html" = "text/html; charset=utf-8"
  ".js" = "text/javascript; charset=utf-8"
  ".jpg" = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".png" = "image/png"
  ".svg" = "image/svg+xml"
  ".webp" = "image/webp"
}

Write-Host "Site is available at $prefix"
Write-Host "Keep this window open while using the site. Press Ctrl+C to stop the server."
Start-Process $prefix

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $response = $context.Response

    try {
      $requestPath = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart("/"))
      if ([string]::IsNullOrWhiteSpace($requestPath)) {
        $requestPath = "index.html"
      }

      $filePath = [IO.Path]::GetFullPath([IO.Path]::Combine($root, $requestPath))
      $rootPrefix = $root + [IO.Path]::DirectorySeparatorChar
      if (!$filePath.StartsWith($rootPrefix, [StringComparison]::OrdinalIgnoreCase)) {
        $response.StatusCode = 403
        $body = [Text.Encoding]::UTF8.GetBytes("Forbidden")
      } elseif (!(Test-Path -LiteralPath $filePath -PathType Leaf)) {
        $response.StatusCode = 404
        $body = [Text.Encoding]::UTF8.GetBytes("Not found")
      } else {
        $extension = [IO.Path]::GetExtension($filePath).ToLowerInvariant()
        if (!$contentTypes.ContainsKey($extension)) {
          $response.StatusCode = 415
          $body = [Text.Encoding]::UTF8.GetBytes("Unsupported file type")
        } else {
          $response.StatusCode = 200
          $response.ContentType = $contentTypes[$extension]
          $body = [IO.File]::ReadAllBytes($filePath)
        }
      }

      $response.ContentLength64 = $body.Length
      if ($context.Request.HttpMethod -ne "HEAD") {
        $response.OutputStream.Write($body, 0, $body.Length)
      }
    } catch {
      Write-Warning "Request failed for $($context.Request.Url.AbsolutePath): $($_.Exception.Message)"
      $response.StatusCode = 500
      $body = [Text.Encoding]::UTF8.GetBytes("Internal server error")
      $response.ContentLength64 = $body.Length
      $response.OutputStream.Write($body, 0, $body.Length)
    } finally {
      $response.Close()
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
