param([int]$AppId,[int]$MovieIndex=0)
$ErrorActionPreference='Stop'
$response=Invoke-RestMethod "https://store.steampowered.com/api/appdetails?appids=$AppId&l=english"
$movie=$response."$AppId".data.movies[$MovieIndex]
$master=$movie.hls_h264
$body=(Invoke-WebRequest $master).Content
if($body -is [byte[]]){$body=[Text.Encoding]::UTF8.GetString($body)}
$variant=($body -split "`n" | Where-Object {$_ -match '^hls_.*video.m3u8'} | Select-Object -Last 1).Trim()
$url=[uri]::new([uri]$master,$variant).AbsoluteUri
Write-Output "$AppId | $($movie.name) | $url"
ffmpeg -nostdin -v error -rw_timeout 20000000 -i $url -map 0:v:0 -c copy "exports/ref-$AppId.mp4"
if($LASTEXITCODE -ne 0){throw 'Video retrieval failed'}
ffmpeg -nostdin -v error -i "exports/ref-$AppId.mp4" -vf 'fps=1/5,scale=320:-1,tile=6x10' -frames:v 1 "exports/ref-$AppId-grid.jpg"
