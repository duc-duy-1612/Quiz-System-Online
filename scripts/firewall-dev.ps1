# Chay PowerShell voi quyen Administrator de mo TCP 5173 (Vite) va 5000 (API) cho mang Private.
# Sau do dien thoai cung Wi-Fi / hotspot moi vao duoc http://<IP-PC>:5173

$rules = @(
    @{ Name = "QuizArena Dev TCP 5173"; Port = 5173 },
    @{ Name = "QuizArena Dev TCP 5000"; Port = 5000 }
)

foreach ($r in $rules) {
    $existing = Get-NetFirewallRule -DisplayName $r.Name -ErrorAction SilentlyContinue
    if ($existing) {
        Remove-NetFirewallRule -DisplayName $r.Name -ErrorAction SilentlyContinue
    }
    New-NetFirewallRule -DisplayName $r.Name -Direction Inbound -Action Allow -Protocol TCP -LocalPort $r.Port -Profile Private
    Write-Host "OK: $($r.Name) (port $($r.Port))"
}

Write-Host "Done. Thu lai mo link duoi QR tren dien thoai."
