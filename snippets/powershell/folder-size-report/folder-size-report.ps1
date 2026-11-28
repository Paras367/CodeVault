# CVX-PS-001 | read-only folder size report
param(
  [Parameter(Mandatory)][string]$Path,
  [int]$Top = 10
)
if (-not (Test-Path -LiteralPath $Path -PathType Container)) { Write-Error "Path not found: $Path"; exit 1 }
Get-ChildItem -LiteralPath $Path -Directory -ErrorAction SilentlyContinue | ForEach-Object {
  $size = (Get-ChildItem -LiteralPath $_.FullName -Recurse -File -ErrorAction SilentlyContinue | Measure-Object Length -Sum).Sum
  [pscustomobject]@{ Folder = $_.Name; SizeMB = [math]::Round(($size / 1MB), 2) }
} | Sort-Object SizeMB -Descending | Select-Object -First $Top | Format-Table -AutoSize
