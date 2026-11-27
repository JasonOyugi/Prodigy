Add-Type -AssemblyName System.Drawing
$root = Split-Path $PSScriptRoot -Parent
$output = Join-Path $root 'public/products/hospital'
New-Item -ItemType Directory -Force -Path $output | Out-Null
$photoMap = Get-Content (Join-Path $root 'src/app/shop/data/hospital-photo-map.json') -Raw | ConvertFrom-Json
foreach ($property in $photoMap.PSObject.Properties) {
    for ($view=0; $view -lt $property.Value.Count; $view++) {
        $image = [System.Drawing.Image]::FromFile((Join-Path $root ".catalog-cache/hospital-album-full/$($property.Value[$view]).jpg"))
        $bitmap = New-Object System.Drawing.Bitmap 1000,1000
        $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
        $graphics.Clear([System.Drawing.Color]::White)
        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $scale = [Math]::Min(900 / $image.Width, 900 / $image.Height)
        $width = [int]($image.Width * $scale)
        $height = [int]($image.Height * $scale)
        $graphics.DrawImage($image,[int]((1000-$width)/2),[int]((1000-$height)/2),$width,$height)
        $suffix = if ($view -eq 0) { '' } else { "-$view" }
        $bitmap.Save((Join-Path $output "$($property.Name)$suffix.jpg"),[System.Drawing.Imaging.ImageFormat]::Jpeg)
        $graphics.Dispose()
        $bitmap.Dispose()
        $image.Dispose()
    }
}
foreach ($key in @('rapidsafe-rtu-500ml','safecet-15','povisafe','dialyclean')) {
    $image = [System.Drawing.Image]::FromFile((Join-Path $root ".catalog-cache/hospital-album/existing-$key.png"))
    $bitmap = New-Object System.Drawing.Bitmap 900,900
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.Clear([System.Drawing.Color]::White)
    $scale = [Math]::Min(820 / $image.Width, 820 / $image.Height)
    $width = [int]($image.Width * $scale)
    $height = [int]($image.Height * $scale)
    $graphics.DrawImage($image,[int]((900-$width)/2),[int]((900-$height)/2),$width,$height)
    $bitmap.Save((Join-Path $output "$key.jpg"),[System.Drawing.Imaging.ImageFormat]::Jpeg)
    $graphics.Dispose()
    $bitmap.Dispose()
    $image.Dispose()
}
foreach ($pending in @(@('dermasept','DERMASEPT 250ML'),@('benzasafe-1l','BENZASAFE 1L'))) {
    $bitmap = New-Object System.Drawing.Bitmap 900,900
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.Clear([System.Drawing.Color]::FromArgb(245,247,247))
    $format = New-Object System.Drawing.StringFormat
    $format.Alignment = [System.Drawing.StringAlignment]::Center
    $rectangle = New-Object System.Drawing.RectangleF 30,360,840,180
    $graphics.DrawString("$($pending[1])`nProduct photo pending",(New-Object System.Drawing.Font 'Arial',28),[System.Drawing.Brushes]::DimGray,$rectangle,$format)
    $bitmap.Save((Join-Path $output "$($pending[0]).jpg"),[System.Drawing.Imaging.ImageFormat]::Jpeg)
    $graphics.Dispose()
    $bitmap.Dispose()
}
Write-Output "Prepared $($photoMap.PSObject.Properties.Name.Count) individual album product sets, 4 verified catalog photos and 2 explicit photo-pending placeholders."