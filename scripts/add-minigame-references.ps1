param([switch]$Apply)
$ErrorActionPreference='Stop'
$doc='G16BdQz1uo4FYcx3NCdcBQQln4f'
$anchor='doxcnUN8UP9Mjfus93b9nyytt1c'
function Invoke-Lark([string[]]$CommandArgs){
 $raw=& lark-cli @CommandArgs
 if($LASTEXITCODE -ne 0){throw ($raw -join "`n")}
 $result=($raw -join "`n")|ConvertFrom-Json
 if(-not $result.ok){throw ($raw -join "`n")}
 return $result
}
function Fetch-References {
 return Invoke-Lark @('docs','+fetch','--doc',$doc,'--scope','section','--start-block-id',$anchor,'--detail','with-ids','--as','user','--format','json')
}
$before=Fetch-References
if($before.data.document.revision_id -ne 173){throw 'Baseline revision is not 173. Inspect live state; do not rerun writes.'}
[xml]$baseline=$before.data.document.content
$original=Invoke-Lark @('docs','+fetch','--doc',$doc,'--scope','range','--start-block-id','CsNwdbIIRoMo4NxfhWxceVp9nfc','--end-block-id',$anchor,'--detail','with-ids','--as','user','--format','json')
$manifest=Get-Content -Raw -Encoding UTF8 docs/minigames-add-manifest.json|ConvertFrom-Json
$cases=@(
 @{Name='nos'; After='doxcnpJGCmf9mFnDZTxp1MLzg0e'},
 @{Name='cms'; After='previous'},
 @{Name='mms'; After='doxcnh8fBl0qtP3cyonB1zsjEWr'},
 @{Name='garage'; After='previous'},
 @{Name='mafia'; After='doxcn9YdanLiETnY9WxW6iNqOrf'}
)
foreach($case in $cases){
 [xml]$part='<root>'+(Get-Content -Raw -Encoding UTF8 "docs/minigames-add-$($case.Name).xml")+'</root>'
 if(@($part.root.ChildNodes).Count -ne 7){throw 'Expected 7 text blocks per new case'}
 if(-not(Test-Path -LiteralPath "exports/add-$($case.Name)-keyframes.jpg")){throw 'Missing image'}
}
foreach($change in $manifest.changes){
 $node=$baseline.SelectSingleNode("//*[@id='$($change.id)']")
 if($null -eq $node -or -not $node.InnerText.Contains($change.pattern)){throw 'Expected old wording missing'}
}
if(-not $Apply){
 $preview=Invoke-Lark @('docs','+update','--doc',$doc,'--command','block_insert_after','--block-id',$cases[0].After,'--content','@docs/minigames-add-nos.xml','--revision-id','173','--as','user','--dry-run')
 [pscustomobject]@{dryRun=$true;baselineRevision=173;newCases=5;newFrames=30;newImageBoards=5;existingCasesPreserved=4;wordingChanges=$manifest.changes.Count;deleteOperations=0;preview=$preview.data}|ConvertTo-Json -Depth 7
 exit 0
}
$previousImage=''
$newMedia=@()
foreach($case in $cases){
 $afterId=if($case.After -eq 'previous'){$previousImage}else{$case.After}
 $live=Fetch-References
 $written=Invoke-Lark @('docs','+update','--doc',$doc,'--command','block_insert_after','--block-id',$afterId,'--content',("@docs/minigames-add-$($case.Name).xml"),'--revision-id',([string]$live.data.document.revision_id),'--as','user')
 $live=Fetch-References
 [xml]$liveXml=$live.data.document.content
 [xml]$part='<root>'+(Get-Content -Raw -Encoding UTF8 "docs/minigames-add-$($case.Name).xml")+'</root>'
 $lastText=$part.root.LastChild.InnerText
 $matches=@($liveXml.fragment.ChildNodes|Where-Object {$_.LocalName -eq 'p' -and $_.InnerText -ceq $lastText})
 if($matches.Count -ne 1){throw 'Inserted case text not uniquely found'}
 $lastId=$matches[0].GetAttribute('id')
 $media=Invoke-Lark @('docs','+media-insert','--doc',$doc,'--file',("exports/add-$($case.Name)-keyframes.jpg"),'--width','1200','--caption',("Keyframes | $($case.Name) | Original video timestamps"),'--as','user')
 $previousImage=$media.data.block_id
 if(-not $previousImage){throw 'Image insert did not return block_id'}
 $moved=Invoke-Lark @('docs','+update','--doc',$doc,'--command','block_move_after','--block-id',$lastId,'--src-block-ids',$previousImage,'--as','user')
 $newMedia+=$media.data
 Write-Output ("Inserted case and moved image: $($case.Name) | $previousImage")
}
foreach($change in $manifest.changes){
 $live=Fetch-References
 [xml]$liveXml=$live.data.document.content
 $node=$liveXml.SelectSingleNode("//*[@id='$($change.id)']")
 $oldNode=$baseline.SelectSingleNode("//*[@id='$($change.id)']")
 if($null -eq $node -or $node.OuterXml -cne $oldNode.OuterXml){throw 'Existing text changed concurrently; stopping'}
 $changed=Invoke-Lark @('docs','+update','--doc',$doc,'--command','str_replace','--pattern',$change.pattern,'--content',([System.Security.SecurityElement]::Escape($change.replacement)),'--revision-id',([string]$live.data.document.revision_id),'--as','user')
 $oldNode.InnerXml=$oldNode.InnerXml.Replace([System.Security.SecurityElement]::Escape($change.pattern),[System.Security.SecurityElement]::Escape($change.replacement))
}
$final=Fetch-References
[xml]$finalXml=$final.data.document.content
foreach($oldNode in $baseline.fragment.ChildNodes){
 $id=$oldNode.GetAttribute('id')
 $node=$finalXml.SelectSingleNode("//*[@id='$id']")
 if($null -eq $node -or $node.OuterXml -cne $oldNode.OuterXml){throw "Preservation mismatch: $id"}
}
foreach($case in $cases){
 [xml]$part='<root>'+(Get-Content -Raw -Encoding UTF8 "docs/minigames-add-$($case.Name).xml")+'</root>'
 foreach($expected in $part.root.ChildNodes){
  $matches=@($finalXml.fragment.ChildNodes|Where-Object {$_.LocalName -eq $expected.LocalName -and $_.InnerXml -ceq $expected.InnerXml})
  if($matches.Count -ne 1){throw "New text/links mismatch: $($case.Name)"}
 }
}
$headings=@($finalXml.fragment.ChildNodes|Where-Object {$_.LocalName -eq 'h2'})
$images=@($finalXml.fragment.ChildNodes|Where-Object {$_.LocalName -eq 'img'})
if($headings.Count -ne 9 -or $images.Count -ne 9){throw 'Expected exactly 9 cases and 9 image boards'}
$preserved=Invoke-Lark @('docs','+fetch','--doc',$doc,'--scope','range','--start-block-id','CsNwdbIIRoMo4NxfhWxceVp9nfc','--end-block-id',$anchor,'--detail','with-ids','--as','user','--format','json')
if($preserved.data.document.content -cne $original.data.document.content){throw 'Original design content changed'}
[pscustomobject]@{ok=$true;revision=$final.data.document.revision_id;references=9;imageBoards=9;totalFrames=51;newTextBlocksExact=35;existingBlocksPreserved=$true;originalDesignExactMatch=$true;headings=@($headings|ForEach-Object {$_.InnerText});media=$newMedia}|ConvertTo-Json -Depth 8
