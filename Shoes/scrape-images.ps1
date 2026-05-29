$ErrorActionPreference = 'Stop'
& (Join-Path $PSScriptRoot '..\LearningTemplate\scrape-images.ps1') -ProjectPath $PSScriptRoot -Provider Wikipedia
