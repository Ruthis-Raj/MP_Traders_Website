# Neon-la connection string copy pannitu idha run pannunga: .\db.ps1
$env:DATABASE_URL = (Get-Clipboard | Out-String).Trim()
if ($env:DATABASE_URL -notlike "postgresql://*") {
    Write-Host "Database URL copy aagala. Neon-la copy pannunga."
    Remove-Item Env:DATABASE_URL -ErrorAction SilentlyContinue
    return
}
python manage.py migrate
python manage.py createsuperuser
Remove-Item Env:DATABASE_URL
Set-Clipboard " "
