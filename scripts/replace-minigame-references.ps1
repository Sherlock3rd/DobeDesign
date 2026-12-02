param([switch]$Apply)
$ErrorActionPreference = 'Stop'
$doc = 'G16BdQz1uo4FYcx3NCdcBQQln4f'
$anchor = 'doxcnUN8UP9Mjfus93b9nyytt1c'
function Invoke-Lark([string[]]$CommandArgs) {
  $raw = & lark-cli @CommandArgs
  if ($LASTEXITCODE -ne 0) { throw "lark-cli failed: $($CommandArgs[0..1] -join ' ')" }
  $result = ($raw -join "`n") | ConvertFrom-Json
  if (-not $result.ok) { throw 'lark-cli did not return ok:true' }
  return $result
}
$old = Invoke-Lark @('docs','+fetch','--doc',$doc,'--scope','section','--start-block-id',$anchor,'--detail','with-ids','--as','user','--format','json')
if ($old.data.document.revision_id -ne 154) { throw "Document changed from inspected revision 154; re-inspect before applying." }
[xml]$oldXml = $old.data.document.content
$oldNodes = @($oldXml.fragment.ChildNodes | Where-Object {$_.GetAttribute('id') -ne $anchor})
$oldIds = @($oldNodes | ForEach-Object {$_.GetAttribute('id')})
if ($oldIds.Count -ne 47) { throw "Unexpected target count: $($oldIds.Count)" }
if ($old.data.document.content -notmatch 'Blue Estate' -or $old.data.document.content -notmatch 'Mad Max') { throw 'Expected old reference section not found' }
foreach ($n in 0..5) {
  $localFile = 'docs/minigames-corrected-{0:D2}.xml' -f $n
  [xml]$validXml = '<root>' + (Get-Content -Raw -Encoding UTF8 $localFile) + '</root>'
}
$original = Invoke-Lark @('docs','+fetch','--doc',$doc,'--scope','range','--start-block-id','CsNwdbIIRoMo4NxfhWxceVp9nfc','--end-block-id',$anchor,'--detail','with-ids','--as','user','--format','json')
if (-not $Apply) {
  $preview = Invoke-Lark @('docs','+update','--doc',$doc,'--command','append','--content','@docs/minigames-corrected-00.xml','--as','user','--dry-run')
  [pscustomobject]@{ mode='dry-run'; revision=154; oldBlocksToRemove=$oldIds.Count; originalSectionChars=$original.data.document.content.Length; newReferenceCount=4; newImages=4; newFrames=21; xmlValidated=$true } | ConvertTo-Json -Compress
  exit 0
}
# Stage replacement content first. Old IDs remain valid because only appends occur.
$head = Invoke-Lark @('docs','+update','--doc',$doc,'--command','append','--content','@docs/minigames-corrected-00.xml','--as','user')
$imageNames = @('bike','car','shooting','damage')
$insertedImages = @()
foreach ($n in 1..4) {
  $localFile = '@docs/minigames-corrected-{0:D2}.xml' -f $n
  $result = Invoke-Lark @('docs','+update','--doc',$doc,'--command','append','--content',$localFile,'--as','user')
  $imageFile = 'exports/correct-' + $imageNames[$n-1] + '-keyframes.jpg'
  $imageWidth = if ($n -eq 4) {'640'} else {'1200'}
  $media = Invoke-Lark @('docs','+media-insert','--doc',$doc,'--file',$imageFile,'--width',$imageWidth,'--caption',('Keyframes | '+$imageNames[$n-1]+' | Original video timestamps'),'--as','user')
  $insertedImages += $media.data
  Write-Output "Staged reference $n and image."
}
$tail = Invoke-Lark @('docs','+update','--doc',$doc,'--command','append','--content','@docs/minigames-corrected-05.xml','--as','user')
$current = Invoke-Lark @('docs','+fetch','--doc',$doc,'--scope','section','--start-block-id',$anchor,'--detail','with-ids','--as','user','--format','json')
[xml]$currentXml = $current.data.document.content
foreach ($node in $oldNodes) {
  $id = $node.GetAttribute('id')
  $liveNode = $currentXml.SelectSingleNode("//*[@id='$id']")
  if ($null -eq $liveNode -or $liveNode.OuterXml -ne $node.OuterXml) { throw "Original reference edited concurrently: $id" }
}
$removed = Invoke-Lark @('docs','+update','--doc',$doc,'--command','block_delete','--block-id',($oldIds -join ','),'--revision-id',([string]$current.data.document.revision_id),'--as','user')
$after = Invoke-Lark @('docs','+fetch','--doc',$doc,'--scope','section','--start-block-id',$anchor,'--detail','with-ids','--as','user','--format','json')
[xml]$afterXml = $after.data.document.content
$expectedText = @($oldXml.fragment.FirstChild.InnerText)
foreach ($n in 0..5) {
  [xml]$part = '<root>' + (Get-Content -Raw -Encoding UTF8 ('docs/minigames-corrected-{0:D2}.xml' -f $n)) + '</root>'
  $expectedText += @($part.root.ChildNodes | ForEach-Object {$_.InnerText})
}
$actualText = @($afterXml.fragment.ChildNodes | Where-Object {$_.LocalName -ne 'img'} | ForEach-Object {$_.InnerText})
if (($expectedText -join "`n") -cne ($actualText -join "`n")) { throw 'Text readback mismatch' }
$imageCount = @($afterXml.fragment.ChildNodes | Where-Object {$_.LocalName -eq 'img'}).Count
if ($imageCount -ne 4) { throw "Image count mismatch: $imageCount" }
$preserved = Invoke-Lark @('docs','+fetch','--doc',$doc,'--scope','range','--start-block-id','CsNwdbIIRoMo4NxfhWxceVp9nfc','--end-block-id',$anchor,'--detail','with-ids','--as','user','--format','json')
if ($preserved.data.document.content -cne $original.data.document.content) { throw 'Original design content changed' }
[pscustomobject]@{ok=$true; revision=$after.data.document.revision_id; removedOldBlocks=$oldIds.Count; references=4; images=$imageCount; frames=21; textBlocks=$actualText.Count; exactTextMatch=$true; originalDesignExactMatch=$true; media=$insertedImages} | ConvertTo-Json -Depth 8
