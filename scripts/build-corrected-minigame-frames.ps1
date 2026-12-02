$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$sets = @(
  @{Name='bike'; Video='correct-bike-engine.webm'; Times=@(30,285,320,960,989,990)},
  @{Name='car'; Video='correct-car-disassembly.webm'; Times=@(40,130,260,325,450,850)},
  @{Name='shooting'; Video='correct-gta-test.webm'; Times=@(3,5,8,11.8,12.2,15)},
  @{Name='damage'; Video='ref-747910.mp4'; Times=@(62,62.5,63.5)}
)
foreach ($set in $sets) {
  $count = $set.Times.Count
  $columns = if ($count -eq 3) { 1 } else { 2 }
  $rows = [int][Math]::Ceiling($count / $columns)
  $canvas = New-Object System.Drawing.Bitmap (640*$columns),(390*$rows)
  $graphics = [System.Drawing.Graphics]::FromImage($canvas)
  $graphics.Clear([System.Drawing.Color]::FromArgb(20,24,30))
  $font = New-Object System.Drawing.Font 'Arial',16
  for ($i=0; $i -lt $count; $i++) {
    $seconds = $set.Times[$i]
    $framePath = "exports/correct-$($set.Name)-frame-$i.png"
    & ffmpeg -y -ss $seconds -i "exports/$($set.Video)" -frames:v 1 -vf 'scale=640:360:force_original_aspect_ratio=decrease,pad=640:360:(ow-iw)/2:(oh-ih)/2:black' $framePath -loglevel error
    if ($LASTEXITCODE -ne 0) { throw "Frame extraction failed: $framePath" }
    $frame = [System.Drawing.Image]::FromFile((Join-Path $PWD $framePath))
    $x = ($i % $columns)*640
    $y = [int][Math]::Floor($i/$columns)*390
    $graphics.DrawImage($frame,$x,$y,640,360)
    $stamp = [TimeSpan]::FromSeconds($seconds).ToString('mm\:ss\.f')
    $graphics.DrawString("$($i+1)  |  $stamp",$font,[System.Drawing.Brushes]::White,$x+12,$y+362)
    $frame.Dispose()
  }
  $outPath = Join-Path $PWD "exports/correct-$($set.Name)-keyframes.jpg"
  $canvas.Save($outPath,[System.Drawing.Imaging.ImageFormat]::Jpeg)
  $font.Dispose(); $graphics.Dispose(); $canvas.Dispose()
  Write-Output $outPath
}
