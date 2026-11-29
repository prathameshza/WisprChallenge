# Rebuild the Vite app and sync its output to the repo-root docs/ folder
# that GitHub Pages serves (Settings -> Pages -> main / docs).

Set-Location -Path "$PSScriptRoot\Round2"
npm run build
if ($LASTEXITCODE -ne 0) { throw "Vite build failed." }

$source = Join-Path $PSScriptRoot "Round2\docs"
$target = Join-Path $PSScriptRoot "docs"
New-Item -ItemType Directory -Force -Path $target | Out-Null
Copy-Item -Force -Recurse -Path "$source\*" -Destination $target
Write-Host "Synced Round2/docs -> docs/ (GitHub Pages source)."
