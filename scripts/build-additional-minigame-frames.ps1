$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$sets = @(
 @{Name='nos'; Id='26f6PQ0pqkM'; Times=@(12,36,64,98,104,122)},
 @{Name='cms'; Id='xO1OSUIWsbY'; Times=@(180,213,232,237,245,251)},
 @{Name='mms'; Id='OvjWlQ5dHMc'; Times=@(10,44,54,57,62,123)},
 @{Name='garage'; Id='ZTX050N0bkQ'; Times=@(10,110,400,550,790,905)},
 @{Name='mafia'; Id='uDOsFprPNcQ'; Times=@(8,44,53,54.5,55.5,60)}
)
foreach($set in $sets){
 $canvas=New-Object System.Drawing.Bitmap 1280,1170
 $g=[System.Drawing.Graphics]::FromImage($canvas)
 $g.Clear([System.Drawing.Color]::FromArgb(20,24,30))
 $font=New-Object System.Drawing.Font 'Arial',16
 for($i=0;$i -lt 6;$i++){
  $seconds=$set.Times[$i]
  $framePath="exports/add-$($set.Name)-frame-$i.png"
  & ffmpeg -y -ss $seconds -i "exports/add-$($set.Id).webm" -frames:v 1 -vf 'scale=640:360:force_original_aspect_ratio=decrease,pad=640:360:(ow-iw)/2:(oh-ih)/2:black' $framePath -loglevel error
  if($LASTEXITCODE -ne 0){throw "Failed $framePath"}
  $frame=[System.Drawing.Image]::FromFile((Join-Path $PWD $framePath))
  $x=($i%2)*640; $y=[int][Math]::Floor($i/2)*390
  $g.DrawImage($frame,$x,$y,640,360)
  $stamp=[TimeSpan]::FromSeconds($seconds).ToString('mm\:ss\.f')
  $g.DrawString("$($i+1) | $stamp",$font,[System.Drawing.Brushes]::White,$x+12,$y+362)
  $frame.Dispose()
 }
 $out=Join-Path $PWD "exports/add-$($set.Name)-keyframes.jpg"
 $canvas.Save($out,[System.Drawing.Imaging.ImageFormat]::Jpeg)
 $font.Dispose();$g.Dispose();$canvas.Dispose()
 Write-Output $out
}
