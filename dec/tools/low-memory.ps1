param([ValidateSet('fabric','forge','neoforge','bedrock','netease','levilamina','check-fabric','check-worldgen')][string]$Target='bedrock', [ValidatePattern('^[0-9.]+$')][string]$Minecraft)
# 仅影响本次子进程。按系统提交余量和系统盘空间检查，避免多个大型任务一起运行。
$ErrorActionPreference = 'Stop'
$project = Split-Path $PSScriptRoot -Parent
$temp = Join-Path $project '.rimeweave\tmp'
[IO.Directory]::CreateDirectory($temp) | Out-Null
$saved = @{}
foreach ($key in 'TEMP','TMP','TMPDIR','NODE_OPTIONS','JAVA_TOOL_OPTIONS','GRADLE_USER_HOME') {
  $saved[$key] = [Environment]::GetEnvironmentVariable($key)
}
try {
  $forgeCache = Join-Path $project '.rimeweave\forge-gradle'
  if ($Target -eq 'forge' -and (Test-Path (Join-Path $forgeCache 'caches\minecraftforge'))) {
    $env:GRADLE_USER_HOME = $forgeCache
    $init = Join-Path $forgeCache 'init.d'
    [IO.Directory]::CreateDirectory($init) | Out-Null
    Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'forge-cached.gradle') -Destination $init
  }
  $env:TEMP = $env:TMP = $env:TMPDIR = $temp
  $env:NODE_OPTIONS = '--max-old-space-size=432 --max-semi-space-size=4'
  $env:JAVA_TOOL_OPTIONS = "-XX:ActiveProcessorCount=2 -XX:TieredStopAtLevel=1 -Xms32m -Xmx512m -Dorg.gradle.workers.max=1 -Dorg.gradle.jvmargs=-Xmx512m -Djava.io.tmpdir=$temp"
  $log = Join-Path $temp "$Target.log"
  $err = Join-Path $temp "$Target.err"
  function Get-BuildHeadroom {
    $free = [int]((Get-CimInstance Win32_OperatingSystem).FreeVirtualMemory / 1024)
    $disk = [int]([IO.DriveInfo]::new($env:SystemDrive).AvailableFreeSpace / 1MB)
    Write-Host "Commit available $free MiB, system disk free $disk MiB"
    return ($free -ge 450 -and $disk -ge 850)
  }
  if (!(Get-BuildHeadroom)) { throw 'Insufficient system resources' }
  $arguments = @('tools/check-independent.mjs', $Target)
  if ($Minecraft) { $arguments += @('--minecraft', $Minecraft) }
  $program = 'node'
  if ($Target.StartsWith('check-')) {
    $program = 'powershell'
    $arguments = @('-NoProfile','-File',"tools/$Target.ps1")
  }
  $job = Start-Process -FilePath $program -ArgumentList $arguments -WorkingDirectory $project -PassThru -WindowStyle Hidden -RedirectStandardOutput $log -RedirectStandardError $err
  $handle = $job.Handle
  while (!$job.WaitForExit(2000)) {
    if (!(Get-BuildHeadroom) -and !$job.HasExited) {
      # 仅停止本次启动的构建树，保留其他程序。
      taskkill.exe /T /PID $job.Id /F
      throw 'Stopped this build to preserve system resources'
    }
  }
  $job.WaitForExit()
  Get-BuildHeadroom | Out-Null
  Get-Content -LiteralPath $log -Encoding UTF8 -Tail 5
  if ($job.ExitCode -ne 0) {
    Get-Content -LiteralPath $err -Encoding UTF8 -Tail 20
    throw "Build failed for $Target"
  }
} finally {
  foreach ($key in $saved.Keys) {
    [Environment]::SetEnvironmentVariable($key, $saved[$key])
  }
}
