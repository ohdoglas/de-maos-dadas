[CmdletBinding()]
param([switch]$ConfigureFirewall, [switch]$SkipFirewall)

$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$port = 4174
$ruleName = 'DeMaosDadas-LAN-4174'

if (-not (Test-Path -LiteralPath 'dist/index.html')) {
    throw 'Compile o album com npm run build antes de abrir na rede.'
}

$network = Get-NetIPConfiguration |
    Where-Object { $_.IPv4DefaultGateway -and $_.IPv4Address -and $_.NetAdapter.Status -eq 'Up' } |
    Sort-Object { $_.NetIPv4Interface.InterfaceMetric } |
    Select-Object -First 1
if (-not $network) { throw 'Conecte este computador a uma rede IPv4 e tente novamente.' }

$address = $network.IPv4Address | Select-Object -First 1
$ip = $address.IPAddress
$prefix = [int]$address.PrefixLength
$bytes = [System.Net.IPAddress]::Parse($ip).GetAddressBytes()
for ($index = 0; $index -lt $bytes.Length; $index++) {
    $networkBits = [Math]::Max(0, [Math]::Min(8, $prefix - 8 * $index))
    $mask = 256 - (1 -shl (8 - $networkBits))
    $bytes[$index] = $bytes[$index] -band $mask
}
$subnet = '{0}/{1}' -f ([System.Net.IPAddress]::new($bytes)), $prefix
$node = (Get-Command node.exe).Source
$route = "http://${ip}:${port}/"
$rule = Get-NetFirewallRule -Name $ruleName -ErrorAction SilentlyContinue

if ($ConfigureFirewall) {
    $scope = @{
        LocalAddress = $ip
        RemoteAddress = $subnet
        InterfaceAlias = $network.InterfaceAlias
        Protocol = 'TCP'
        LocalPort = $port
        Program = $node
        Enabled = 'True'
        Direction = 'Inbound'
        Action = 'Allow'
    }
    if ($rule) {
        Set-NetFirewallRule -Name $ruleName @scope
    } else {
        New-NetFirewallRule -Name $ruleName -DisplayName 'De maos dadas - album na rede local' @scope | Out-Null
    }
    exit
}

if (-not $SkipFirewall) {
    $addresses = if ($rule) { $rule | Get-NetFirewallAddressFilter }
    if (-not $rule -or $rule.Enabled -ne 'True' -or $addresses.LocalAddress -notcontains $ip -or $addresses.RemoteAddress -notcontains $subnet) {
        Write-Host "Autorize no Windows a regra de acesso ao album para a rede $subnet."
        $firewallArgs = '-NoProfile -File "{0}" -ConfigureFirewall' -f $PSCommandPath
        $elevated = Start-Process powershell.exe -ArgumentList $firewallArgs -Verb RunAs -WindowStyle Hidden -Wait -PassThru
        if ($elevated.ExitCode -ne 0) { throw 'O Windows nao conseguiu liberar a porta do album.' }
    }
}

Write-Host "Abra no outro computador: $route"
Write-Host 'Deixe esta janela aberta enquanto estiver usando o album.'
& $node './node_modules/vite/bin/vite.js' preview --host $ip --port $port --strictPort --bypass-lock
exit $LASTEXITCODE
