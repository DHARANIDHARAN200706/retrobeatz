$files = Get-ChildItem 'frames2'
$count = 0
foreach ($f in $files) {
    $name = $f.Name
    if ($name -match 'ezgif-frame-(\d+)\.jpg') {
        $index = [int]$matches[1]
        $newIndex = $index + 150
        $newName = "ezgif-frame-" + $newIndex.ToString("D3") + ".jpg"
        $dest = Join-Path "frames" $newName
        Move-Item $f.FullName $dest -Force
        $count++
    }
}
Write-Host "Moved $count files"
