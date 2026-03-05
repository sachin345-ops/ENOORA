$MavenUrl = "https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.6/apache-maven-3.9.6-bin.zip"
$MavenZip = "maven.zip"
$ExtractPath = "$PWD"

Write-Host "Downloading Maven..."
Invoke-WebRequest -Uri $MavenUrl -OutFile $MavenZip

Write-Host "Extracting Maven..."
Expand-Archive -Path $MavenZip -DestinationPath $ExtractPath -Force

$MavenHome = "$ExtractPath\apache-maven-3.9.6"
$MavenBin = "$MavenHome\bin"

Write-Host "Maven set up at $MavenHome"
Write-Host "You can run maven commands using: $MavenBin\mvn.cmd"

# Validate
& "$MavenBin\mvn.cmd" -version
