<#
.SYNOPSIS
  Safe Windows PowerShell setup and verification script for the HyperFrames video editing workspace.

.DESCRIPTION
  Checks local prerequisites (Node.js >= 22.19.0, npm, npx, FFmpeg, FFprobe, Chrome Headless Shell,
  and HyperFrames CLI v0.10.15) without making destructive changes. Optionally ensures the
  HyperFrames rendering browser and installs/verifies the Core Agent Skills.

.EXAMPLE
  Set-ExecutionPolicy -Scope Process Bypass
  .\hyperframes-workspace\scripts\setup-windows.ps1

.EXAMPLE
  .\hyperframes-workspace\scripts\setup-windows.ps1 -InstallBrowser -InstallSkills
#>

[CmdletBinding()]
param(
    [switch]$InstallBrowser,
    [switch]$InstallSkills,
    [string]$HyperFramesVersion = "0.10.15"
)

$ErrorActionPreference = "Stop"

function Write-Section($Title) {
    Write-Host ""
    Write-Host "=== $Title ===" -ForegroundColor Cyan
}

function Write-Pass($Message) {
    Write-Host "  [OK]   $Message" -ForegroundColor Green
}

function Write-Warn($Message) {
    Write-Host "  [WARN] $Message" -ForegroundColor Yellow
}

function Write-Fail($Message) {
    Write-Host "  [FAIL] $Message" -ForegroundColor Red
}

$workspaceRoot = Split-Path -Parent $PSScriptRoot
$missingDeps = @()

Write-Section "HyperFrames Local Environment Check (Windows)"
Write-Host "  Workspace: $workspaceRoot"

# 1. Node.js (>= 22.19.0)
Write-Section "1. Node.js, npm & npx"
$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeCmd) {
    Write-Fail "Node.js not found. Install Node.js 22.19.0+ (LTS) from https://nodejs.org/ or via: winget install OpenJS.NodeJS.LTS"
    $missingDeps += "Node.js 22.19.0+"
} else {
    $nodeVersionRaw = (& node -v).Trim()
    $nodeVersionClean = $nodeVersionRaw.TrimStart('v')
    $parsedNode = [version]$nodeVersionClean
    $minNode = [version]"22.19.0"
    if ($parsedNode -ge $minNode) {
        Write-Pass "Node.js $nodeVersionRaw (>= 22.19.0)"
    } else {
        Write-Fail "Node.js $nodeVersionRaw is below the required 22.19.0. Upgrade via https://nodejs.org/ or: winget install OpenJS.NodeJS.LTS"
        $missingDeps += "Node.js >= 22.19.0"
    }
}

foreach ($tool in @("npm", "npx")) {
    $cmd = Get-Command $tool -ErrorAction SilentlyContinue
    if ($cmd) {
        $ver = (& $tool -v).Trim()
        Write-Pass "$tool $ver ($($cmd.Source))"
    } else {
        Write-Fail "$tool not found in PATH."
        $missingDeps += $tool
    }
}

# 2. FFmpeg & FFprobe
Write-Section "2. FFmpeg & FFprobe"
foreach ($mediaTool in @("ffmpeg", "ffprobe")) {
    $cmd = Get-Command $mediaTool -ErrorAction SilentlyContinue
    if ($cmd) {
        $firstLine = (& $mediaTool -version | Select-Object -First 1)
        Write-Pass "$firstLine ($($cmd.Source))"
    } else {
        Write-Fail "$mediaTool not found. Install via: winget install Gyan.FFmpeg (then restart PowerShell)"
        $missingDeps += $mediaTool
    }
}

# 3. HyperFrames CLI & Doctor
Write-Section "3. HyperFrames CLI (v$HyperFramesVersion)"
if ($missingDeps -notcontains "npx" -and $missingDeps -notcontains "Node.js 22.19.0+") {
    Push-Location $workspaceRoot
    try {
        $hfVer = (& npx --yes "hyperframes@$HyperFramesVersion" --version).Trim()
        Write-Pass "HyperFrames CLI v$hfVer"

        if ($InstallBrowser) {
            Write-Section "4. Ensuring Chrome Headless Shell"
            & npx --yes "hyperframes@$HyperFramesVersion" browser ensure
        }

        if ($InstallSkills) {
            Write-Section "5. Installing HyperFrames Core Skills"
            & npx --yes skills add heygen-com/hyperframes --skill hyperframes hyperframes-cli hyperframes-registry media-use reverse-any-video style-sampling -y
        }

        Write-Section "Running hyperframes doctor"
        & npx --yes "hyperframes@$HyperFramesVersion" doctor
    }
    finally {
        Pop-Location
    }
} else {
    Write-Warn "Skipping HyperFrames CLI check until Node.js/npx are installed."
}

Write-Section "Summary"
if ($missingDeps.Count -eq 0) {
    Write-Pass "Core system prerequisites are installed."
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor White
    Write-Host "  1. If Chrome Headless Shell was missing above, run:"
    Write-Host "     cd `"$workspaceRoot`"; npx --yes hyperframes@$HyperFramesVersion browser ensure"
    Write-Host "  2. Preview the starter project:"
    Write-Host "     cd `"$workspaceRoot\projects\_starter`"; npm run dev"
    Write-Host "  3. Render a draft MP4:"
    Write-Host "     cd `"$workspaceRoot\projects\_starter`"; npx --yes hyperframes@$HyperFramesVersion render --quality draft --workers 1 -o ..\..\exports\starter-draft.mp4"
} else {
    Write-Fail "Missing prerequisites: $($missingDeps -join ', ')"
    Write-Host "Install the missing items above, reopen PowerShell, and re-run this script."
    exit 1
}
