@echo off
echo === Deploying Movie Explorer to Vercel ===
echo.

echo Building frontend...
call npm run build

if errorlevel 1 (
    echo Build failed!
    pause
    exit /b 1
)

echo.
echo Frontend built successfully!
echo.
echo Deploying to Vercel...
echo You'll need to login if not already logged in.
echo.

call vercel --prod

echo.
echo === Deployment Complete ===
echo.
echo Your app is now live!
echo.
pause
