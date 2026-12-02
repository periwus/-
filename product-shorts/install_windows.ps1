# 상품쇼츠 자동화 - Windows 한 번에 설치
# 사용법: product-shorts 폴더에서 PowerShell을 열고
#   powershell -ExecutionPolicy Bypass -File .\install_windows.ps1
# 관리자 권한 없이 동작하도록 만들었습니다.

$ErrorActionPreference = "Stop"
Set-Location -Path $PSScriptRoot
function Step($msg) { Write-Host "`n=== $msg" -ForegroundColor Cyan }
function Ok($msg)   { Write-Host "  [OK] $msg" -ForegroundColor Green }
function Warn($msg) { Write-Host "  [!] $msg" -ForegroundColor Yellow }

# 1. Python
Step "1/5 Python 확인"
$py = Get-Command py -ErrorAction SilentlyContinue
if (-not $py) { Write-Host "  Python이 없습니다. python.org에서 설치(Add to PATH 체크) 후 다시 실행하세요." -ForegroundColor Red; exit 1 }
$ver = (& py -c "import sys; print('%d.%d' % sys.version_info[:2])").Trim()
if ([version]$ver -lt [version]"3.10") { Write-Host "  Python $ver 입니다. 3.10 이상이 필요합니다." -ForegroundColor Red; exit 1 }
Ok "Python $ver"

# 2. ffmpeg
Step "2/5 ffmpeg 확인/설치"
function Have-Ffmpeg { (Get-Command ffmpeg -ErrorAction SilentlyContinue) -and (Get-Command ffprobe -ErrorAction SilentlyContinue) }
if (-not (Have-Ffmpeg)) {
    $winget = Get-Command winget -ErrorAction SilentlyContinue
    if ($winget) {
        try {
            & winget install --id Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements | Out-Host
        } catch { Warn "winget 설치 실패: $_" }
        # 새 창 없이 PATH 다시 읽기
        $env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")
    }
}
if (-not (Have-Ffmpeg)) {
    Warn "winget으로 안 돼서 직접 내려받습니다 (gyan.dev, 약 100MB)"
    $dest = Join-Path $env:USERPROFILE "ffmpeg"
    $zip = Join-Path $env:TEMP "ffmpeg-release-essentials.zip"
    Invoke-WebRequest -Uri "https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-essentials.zip" -OutFile $zip
    Expand-Archive -Path $zip -DestinationPath $dest -Force
    $bin = (Get-ChildItem $dest -Recurse -Filter ffmpeg.exe | Select-Object -First 1).DirectoryName
    $userPath = [Environment]::GetEnvironmentVariable("Path","User")
    if ($userPath -notlike "*$bin*") { [Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User") }
    $env:Path = "$env:Path;$bin"
}
if (-not (Have-Ffmpeg)) { Write-Host "  ffmpeg 설치에 실패했습니다. PC_실행가이드.md 1단계 ②를 보세요." -ForegroundColor Red; exit 1 }
Ok ((& ffmpeg -version | Select-Object -First 1))

# 3. 파이썬 부품
Step "3/5 파이썬 부품 설치"
& py -m pip install -r requirements.txt
if ($LASTEXITCODE -ne 0) {
    Warn "권한 문제로 실패 → 사용자 영역(--user)에 다시 설치"
    & py -m pip install --user -r requirements.txt
    if ($LASTEXITCODE -ne 0) { Write-Host "  부품 설치 실패. 위 오류 메시지를 Claude에게 보여 주세요." -ForegroundColor Red; exit 1 }
}
Ok "requirements.txt 설치 완료"

# 4. 상품 폴더
Step "4/5 my 폴더 준비"
New-Item -ItemType Directory -Force -Path "my" | Out-Null
Ok "my 폴더 (직접 찍은 영상·사진과 상품 JSON을 여기에)"

# 5. 시험 실행
Step "5/5 예시 영상 만들기 (1~2분)"
& py shorts.py examples\product.json -o output_test
$mp4 = Get-ChildItem output_test -Recurse -Filter *.mp4 | Select-Object -First 1
if (-not $mp4) { Write-Host "  영상이 만들어지지 않았습니다. 위 오류 메시지를 Claude에게 보여 주세요." -ForegroundColor Red; exit 1 }
# ffmpeg는 정보를 stderr로 내보내므로, PowerShell 5.1이 오류로 착각해 멈추지 않게 한다
$ErrorActionPreference = "Continue"
$vol = (& ffmpeg -hide_banner -i $mp4.FullName -af volumedetect -f null NUL 2>&1 | ForEach-Object { "$_" } | Select-String "mean_volume" | Select-Object -First 1) -replace ".*mean_volume:\s*", ""
Ok "영상: $($mp4.FullName)"
Write-Host "  평균 음량: $vol  (-35 dB보다 크면 음성 정상, 아주 작거나 -inf면 무음)"

Write-Host "`n설치 끝! 다음은 PC_실행가이드.md 3단계(내 상품)와 4단계(유튜브 업로드 준비)입니다." -ForegroundColor Cyan
