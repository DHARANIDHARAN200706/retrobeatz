$files = Get-ChildItem 'frames'
foreach ($f in $files) {
    if ($f.Name -match 'ezgif-frame-(\d+)\.jpg') {
        $index = [int]$matches[1]
        if ($index -gt 150) {
            $oldIndex = $index - 150
            $oldName = "ezgif-frame-" + $oldIndex.ToString("D3") + ".jpg"
            Move-Item $f.FullName "frames2/$oldName" -Force
        }
    }
}
