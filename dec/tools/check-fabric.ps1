# Load the shipped JAR through Knot. Only the verification helper is remapped.
$ErrorActionPreference = "Stop"
$project = Split-Path -Parent $PSScriptRoot
$cache = Join-Path $project ".rimeweave"
$loom = "$HOME/.gradle/caches/fabric-loom"
$modules = "$HOME/.gradle/caches/modules-2/files-2.1"
function Find-Dependency($dir, $pattern) {
    $file = Get-ChildItem -LiteralPath $dir -Recurse -Filter $pattern | Select-Object -First 1
    if (!$file) { throw "Missing $pattern in $dir" }
    return $file.FullName
}
$common = Find-Dependency "$loom/minecraftMaven/net/minecraft/minecraft-common" "*1.21.1-loom*.jar"
$game = Find-Dependency "$loom/minecraftMaven/net/minecraft/minecraft-common-intermediary" "*1.21.1-loom*.jar"
$map = Find-Dependency "$loom/1.21.1" "mappings.tiny"
$loader = Find-Dependency "$modules/net.fabricmc/fabric-loader" "fabric-loader-0.16.14.jar"
$api = Find-Dependency "$modules/net.fabricmc.fabric-api/fabric-api" "fabric-api-0.116.12+1.21.1.jar"
$dec = Find-Dependency "$project/dist" "dec-*-fabric-v8-win32-x64.jar"
$classpath = (Get-Content -LiteralPath "$cache/neo-classpath.txt" -Raw).Trim().Split(";")
$deps = $classpath | Where-Object { $_ -match "modules-2" -and $_ -notmatch "neoforge|minecraftforge|modlauncher|securejarhandler|fastutil-8.3|guava-32|gson-2.11|sponge-mixin-0.15.2|tiny-remapper-0.12|mapping-io-0.[28]|customportalapi" -and ($_ -notmatch "org.ow2.asm" -or $_ -match "9.7.1") }
$lib = ($loader + ";" + ($deps -join ";")).Replace("\","/")
$run = Join-Path $cache "fabric-probe"
New-Item -ItemType Directory -Force -Path "$run/mods","$run/classes" | Out-Null
Push-Location $run
try {
    node "$PSScriptRoot/fabric-values.mjs"
    if ($LASTEXITCODE -ne 0) { throw "Reading Bedrock definitions failed" }
    Copy-Item -LiteralPath $api -Destination mods/api.jar
    Copy-Item -LiteralPath $dec -Destination mods/dec.jar
    [IO.File]::WriteAllText("$run/compile.args", '-classpath "' + $common.Replace("\","/") + ';' + $lib + '"')
    [IO.File]::WriteAllText("$run/tools.args", '-classpath "' + $lib + '"')
    [IO.File]::WriteAllText("$run/runtime.args", '-classpath "probe.jar;' + $game.Replace("\","/") + ';' + $lib + '"')
    javac -encoding UTF-8 -proc:none "@compile.args" -d classes "$PSScriptRoot/CheckFabric.java"
    if ($LASTEXITCODE -ne 0) { throw "Compilation failed" }
    jar cf named.jar -C classes .
    if (Test-Path -LiteralPath probe.jar) { Remove-Item -LiteralPath probe.jar }
    java "@tools.args" net.fabricmc.tinyremapper.Main named.jar probe.jar $map named intermediary $common
    if ($LASTEXITCODE -ne 0) { throw "Remap failed" }
    java "-Xms64m" "-Xmx1152m" "-XX:+UseSerialGC" "@runtime.args" CheckFabric
    if ($LASTEXITCODE -ne 0) { throw "Fabric data verification failed" }
} finally {
    Pop-Location
}
