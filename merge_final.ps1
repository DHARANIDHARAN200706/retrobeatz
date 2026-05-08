$files = Get-ChildItem 'frames2'
foreach ($f in $files) {
    if ($f.Name -match 'ezgif-frame-(\d+)\.jpg') {
        $idx = [int]$matches[1] + 150
        $newName = "ezgif-frame-" + $idx.ToString("D3") + ".jpg"
        $dest = Join-Path "frames" $newName
        Move-Item $f.FullName $dest -Force
    }
}
