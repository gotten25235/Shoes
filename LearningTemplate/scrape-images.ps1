param(
    [Parameter(Mandatory = $true)]
    [string]$ProjectPath,

    [ValidateSet('Auto', 'Commons', 'Wikipedia', 'Fandom')]
    [string]$Provider = 'Auto',

    [string]$BaseApi = '',

    [string]$DataFile = '',

    [switch]$Refresh
)

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

function New-QueryString($Query) {
    return ($Query.GetEnumerator() | ForEach-Object {
        '{0}={1}' -f [uri]::EscapeDataString([string]$_.Key), [uri]::EscapeDataString([string]$_.Value)
    }) -join '&'
}

function Invoke-ImageApi($Api, $Query) {
    $uri = "$Api`?$(New-QueryString $Query)"
    for ($attempt = 1; $attempt -le 2; $attempt++) {
        try {
            return Invoke-RestMethod -Uri $uri -Headers @{ 'User-Agent' = 'LocalLearningImageScraper/1.0 (local educational project)' } -TimeoutSec 25
        } catch {
            if ($attempt -eq 2) { throw }
            Start-Sleep -Seconds 2
        }
    }
}

function Get-CommonsImage($Search) {
    $response = Invoke-ImageApi 'https://commons.wikimedia.org/w/api.php' @{
        action = 'query'
        format = 'json'
        generator = 'search'
        gsrnamespace = '6'
        gsrsearch = $Search
        gsrlimit = '1'
        prop = 'imageinfo'
        iiprop = 'url|mime'
        iiurlwidth = '720'
    }

    $page = $response.query.pages.PSObject.Properties.Value |
        Where-Object { $_.imageinfo } |
        Select-Object -First 1

    if (!$page) { return $null }
    $info = $page.imageinfo | Select-Object -First 1
    if ($info.thumburl) { return $info.thumburl }
    return $info.url
}

function Get-WikipediaImage($Search) {
    $response = Invoke-ImageApi 'https://en.wikipedia.org/w/api.php' @{
        action = 'query'
        format = 'json'
        generator = 'search'
        gsrsearch = $Search
        gsrlimit = '1'
        redirects = '1'
        prop = 'pageimages'
        piprop = 'original|thumbnail'
        pithumbsize = '720'
    }

    $page = $response.query.pages.PSObject.Properties.Value |
        Where-Object { $_.original -or $_.thumbnail } |
        Select-Object -First 1

    if (!$page) { return $null }
    if ($page.original -and $page.original.source) { return $page.original.source }
    if ($page.thumbnail -and $page.thumbnail.source) { return $page.thumbnail.source }
    return $null
}

function Get-FandomImage($Api, $Search) {
    $response = Invoke-ImageApi $Api @{
        action = 'query'
        format = 'json'
        generator = 'search'
        gsrsearch = $Search
        gsrlimit = '1'
        redirects = '1'
        prop = 'pageimages'
        piprop = 'original|thumbnail'
        pithumbsize = '720'
    }

    $page = $response.query.pages.PSObject.Properties.Value |
        Where-Object { $_.original -or $_.thumbnail } |
        Select-Object -First 1

    if (!$page) {
        $response = Invoke-ImageApi $Api @{
            action = 'query'
            format = 'json'
            redirects = '1'
            titles = $Search
            prop = 'pageimages'
            piprop = 'original|thumbnail'
            pithumbsize = '720'
        }

        $page = $response.query.pages.PSObject.Properties.Value |
            Where-Object { $_.original -or $_.thumbnail } |
            Select-Object -First 1
    }

    if (!$page) { return $null }
    if ($page.original -and $page.original.source) { return $page.original.source }
    if ($page.thumbnail -and $page.thumbnail.source) { return $page.thumbnail.source }
    return $null
}

$projectRoot = Resolve-Path -LiteralPath $ProjectPath
$configPath = Join-Path $projectRoot 'image-search.json'
$queries = @{}

if (Test-Path -LiteralPath $configPath) {
    $config = Get-Content -LiteralPath $configPath -Raw | ConvertFrom-Json
    if ($Provider -eq 'Auto' -and $config.provider) { $Provider = $config.provider }
    if (!$BaseApi -and $config.baseApi) { $BaseApi = $config.baseApi }
    if ($config.dataFile) { $DataFile = $config.dataFile }
    if ($config.queries) {
        foreach ($prop in $config.queries.PSObject.Properties) {
            $queries[$prop.Name] = [string]$prop.Value
        }
    }
}

if ($Provider -eq 'Auto') { $Provider = 'Commons' }
if ($Provider -eq 'Fandom' -and !$BaseApi) {
    throw 'Fandom provider requires -BaseApi or image-search.json baseApi.'
}

if (!$DataFile) {
    if (Test-Path -LiteralPath (Join-Path $projectRoot 'project-data.js')) {
        $DataFile = 'project-data.js'
    } elseif (Test-Path -LiteralPath (Join-Path $projectRoot 'shoes-data.js')) {
        $DataFile = 'shoes-data.js'
    } else {
        throw 'No project-data.js or shoes-data.js found.'
    }
}

$dataPath = Join-Path $projectRoot $DataFile
$content = Get-Content -LiteralPath $dataPath -Raw
$ids = [regex]::Matches($content, "id:\s*'([^']+)'") |
    ForEach-Object { $_.Groups[1].Value } |
    Where-Object { $_ -notmatch '-learning$' } |
    Select-Object -Unique

$outputPath = Join-Path $projectRoot 'image-overrides.js'
$images = [ordered]@{}
$missing = New-Object System.Collections.Generic.List[string]

if ((Test-Path -LiteralPath $outputPath) -and !$Refresh) {
    $existing = Get-Content -LiteralPath $outputPath -Raw
    foreach ($match in [regex]::Matches($existing, '"([^"]+)":\s*"(https?:[^"]+)"')) {
        $images[$match.Groups[1].Value] = $match.Groups[2].Value -replace '\\/', '/'
    }
}

foreach ($id in $ids) {
    if ($images.Contains($id) -and !$Refresh) { continue }

    $search = if ($queries.ContainsKey($id)) { $queries[$id] } else { $id -replace '-', ' ' }
    $url = $null

    try {
        $url = if ($Provider -eq 'Fandom') {
            Get-FandomImage $BaseApi $search
        } elseif ($Provider -eq 'Wikipedia') {
            Get-WikipediaImage $search
        } else {
            Get-CommonsImage $search
        }
    } catch {
        Write-Host "Skipped ${id}: $($_.Exception.Message)"
    }

    if ($url) {
        $images[$id] = $url
    } else {
        $missing.Add($id)
    }

    Start-Sleep -Milliseconds 2600
}

$lines = New-Object System.Collections.Generic.List[string]
$lines.Add('window.LEARNING_IMAGE_OVERRIDES = {')
$keys = @($images.Keys | Sort-Object)
for ($i = 0; $i -lt $keys.Count; $i++) {
    $key = $keys[$i]
    $comma = if ($i -lt $keys.Count - 1) { ',' } else { '' }
    $url = $images[$key] | ConvertTo-Json -Compress
    $lines.Add("    `"$key`": $url$comma")
}
$lines.Add('};')
$lines.Add('')
$lines.Add('(function applyLearningImages() {')
$lines.Add('    const apply = items => {')
$lines.Add('        if (!Array.isArray(items)) return;')
$lines.Add('        items.forEach(item => {')
$lines.Add('            const imageUrl = window.LEARNING_IMAGE_OVERRIDES[item.id];')
$lines.Add('            if (imageUrl) item.imageUrl = imageUrl;')
$lines.Add('        });')
$lines.Add('    };')
$lines.Add('    if (window.LEARNING_PROJECT) apply(window.LEARNING_PROJECT.items);')
$lines.Add('    apply(window.SHOE_DB);')
$lines.Add('})();')

Set-Content -LiteralPath $outputPath -Value ($lines -join "`r`n") -Encoding UTF8

Write-Host "Saved $($images.Count) image URLs to $outputPath"
if ($missing.Count) {
    Write-Host "No image returned for: $($missing -join ', ')"
}
