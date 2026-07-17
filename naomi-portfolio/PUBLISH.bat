@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"
set "PATH=%PATH%;C:\Program Files\GitHub CLI"

echo ============================================================
echo    Publish Naomi's Portfolio to GitHub + GitHub Pages
echo ============================================================
echo.

REM --- 1. Make sure you are signed in to GitHub (one time) ---
gh auth status >nul 2>&1
if errorlevel 1 (
  echo You need to sign in to GitHub once.
  echo When prompted, choose:  GitHub.com  -^>  HTTPS  -^>  Yes (git auth)
  echo   -^>  Login with a web browser, then authorize in the browser that opens.
  echo.
  gh auth login --hostname github.com --git-protocol https --web
  if errorlevel 1 (
    echo.
    echo Sign-in did not complete. Please run this file again.
    pause & exit /b 1
  )
)

REM --- Get the signed-in username ---
for /f "delims=" %%u in ('gh api user --jq .login 2^>nul') do set "GHUSER=%%u"
echo Signed in as: %GHUSER%
echo.

REM --- 2. Create the repository and push the code ---
echo Creating repository "portfolio" and pushing your code...
gh repo create portfolio --public --source . --remote origin --push
if errorlevel 1 (
  echo.
  echo A repo named "portfolio" may already exist, or push needs a retry.
  echo Trying to push to an existing repository...
  git remote remove origin >nul 2>&1
  git remote add origin https://github.com/%GHUSER%/portfolio.git
  git branch -M main
  git push -u origin main
)
echo.

REM --- 3. Enable GitHub Pages on the main branch ---
echo Enabling GitHub Pages...
gh api -X POST repos/%GHUSER%/portfolio/pages -f "source[branch]=main" -f "source[path]=/" >nul 2>&1
if errorlevel 1 gh api -X PUT repos/%GHUSER%/portfolio/pages -f "source[branch]=main" -f "source[path]=/" >nul 2>&1

REM --- Build a lowercase username for the Pages URL ---
set "LOWER=%GHUSER%"
for %%A in (a b c d e f g h i j k l m n o p q r s t u v w x y z) do call set "LOWER=%%LOWER:%%A=%%A%%"
powershell -NoProfile -Command "Write-Host ''"

echo.
echo ============================================================
echo    DONE!
echo.
echo    Repository : https://github.com/%GHUSER%/portfolio
echo    Live site  : https://%GHUSER%.github.io/portfolio/
echo.
echo    (The live site can take 1 to 2 minutes to appear the
echo     first time. Refresh if you see a 404 at first.)
echo ============================================================
echo.
echo  Next: open Google Classroom, paste the Live site link
echo  (and the Repository link), then click Turn In.
echo.
pause
