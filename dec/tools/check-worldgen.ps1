# This optional check uses the local 1.21.1 Mojang mappings and the cached vanilla dependencies.
$ErrorActionPreference = "Stop"
$project = Split-Path -Parent $PSScriptRoot
$common = Get-ChildItem -LiteralPath "$HOME/.gradle/caches/fabric-loom/minecraftMaven/net/minecraft/minecraft-common" -Recurse -Filter "*1.21.1-loom*.jar" | Select-Object -First 1
$cache = Join-Path $project ".rimeweave"
$classpath = (Get-Content -LiteralPath (Join-Path $cache "neo-classpath.txt") -Raw).Trim().Split(";")
$dependencies = $classpath | Where-Object { $_ -match "modules-2" -and $_ -notmatch "neoforge|minecraftforge|modlauncher|mixin|securejarhandler|fastutil-8.3|guava-32|gson-2.11" }
$path = Join-Path $cache "check-worldgen.args"
$line = '-classpath "' + (($common.FullName + ";" + ($dependencies -join ";")).Replace("\","/")) + '"'
[IO.File]::WriteAllText($path, $line)
Push-Location $cache
try {
    java "-Xms64m" "-Xmx768m" "-XX:+UseSerialGC" "@$path" (Join-Path $PSScriptRoot "CheckWorldgen.java") (Join-Path $project "worldgen")
    if ($LASTEXITCODE -ne 0) { throw "World generation verification failed" }
} finally {
    Pop-Location
}
