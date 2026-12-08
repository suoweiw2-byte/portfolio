param(
  [string]$Source = "$PSScriptRoot/../output/autocheck-full-page-editable.svg",
  [string]$Destination = "$PSScriptRoot/../public/crossover-car/autocheck-full-page.svg"
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$culture = [System.Globalization.CultureInfo]::InvariantCulture
function Format-SvgNumber([double]$value) { $value.ToString('0.###', $culture) }
function Point-Svg($point) { "$(Format-SvgNumber $point.X) $(Format-SvgNumber $point.Y)" }
[xml]$document = Get-Content -Raw -LiteralPath $Source -Encoding utf8
$namespace = 'http://www.w3.org/2000/svg'
$texts = @($document.GetElementsByTagName('text'))
$families = @{}
foreach ($node in $texts) {
  $familyName = $node.GetAttribute('font-family')
  if (!$families.ContainsKey($familyName)) { $families[$familyName] = [System.Drawing.FontFamily]::new($familyName) }
  $family = $families[$familyName]
  $style = [System.Drawing.FontStyle]::Regular
  if ([int]$node.GetAttribute('font-weight') -ge 600) { $style = [System.Drawing.FontStyle]::Bold }
  $size = [float]::Parse($node.GetAttribute('font-size'), $culture)
  $x = [float]::Parse($node.GetAttribute('x'), $culture)
  $baseline = [float]::Parse($node.GetAttribute('y'), $culture)
  $top = $baseline - $size * $family.GetCellAscent($style) / $family.GetEmHeight($style)
  $shape = [System.Drawing.Drawing2D.GraphicsPath]::new()
  $shape.AddString($node.InnerText, $family, [int]$style, $size, [System.Drawing.PointF]::new($x, $top), [System.Drawing.StringFormat]::GenericTypographic)
  $points = $shape.PathPoints
  $types = $shape.PathTypes
  $commands = [System.Text.StringBuilder]::new()
  $index = 0
  while ($index -lt $points.Length) {
    $type = $types[$index] -band 7
    if ($type -eq 0) {
      [void]$commands.Append("M$(Point-Svg $points[$index])")
    } elseif ($type -eq 1) {
      [void]$commands.Append("L$(Point-Svg $points[$index])")
    } elseif ($type -eq 3) {
      if ($index + 2 -ge $points.Length) { throw 'Incomplete cubic Bezier' }
      [void]$commands.Append("C$(Point-Svg $points[$index]) $(Point-Svg $points[$index+1]) $(Point-Svg $points[$index+2])")
      $index += 2
    } else { throw "Unsupported outline segment $type" }
    if (($types[$index] -band 128) -ne 0) { [void]$commands.Append('Z') }
    $index++
  }
  $replacement = $document.CreateElement('g', $namespace)
  $replacement.SetAttribute('id', $node.GetAttribute('id'))
  $replacement.SetAttribute('aria-label', $node.InnerText)
  $glyph = $document.CreateElement('path', $namespace)
  $glyph.SetAttribute('d', $commands.ToString())
  $glyph.SetAttribute('fill', $node.GetAttribute('fill'))
  $glyph.SetAttribute('fill-rule', 'nonzero')
  [void]$replacement.AppendChild($glyph)
  [void]$node.ParentNode.ReplaceChild($replacement, $node)
  $shape.Dispose()
}
foreach ($family in $families.Values) { $family.Dispose() }
$settings = [System.Xml.XmlWriterSettings]::new()
$settings.Encoding = [System.Text.UTF8Encoding]::new($false)
$settings.Indent = $true
$writer = [System.Xml.XmlWriter]::Create([System.IO.Path]::GetFullPath($Destination), $settings)
try { $document.Save($writer) } finally { $writer.Dispose() }
$imageCount = $document.GetElementsByTagName('image').Count
$textCount = $document.GetElementsByTagName('text').Count
if ($imageCount -ne 0 -or $textCount -ne 0) { throw 'Outlined SVG must contain no raster images or font-dependent text.' }
[pscustomobject]@{ OutlinedTextLines=$texts.Count; RasterImages=$imageCount; FontDependentText=$textCount; Destination=[System.IO.Path]::GetFullPath($Destination) } | ConvertTo-Json -Compress
