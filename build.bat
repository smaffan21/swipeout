@echo off
cd /d "%~dp0"
python scripts\make-icon.py || exit /b 1
python -m PyInstaller --noconfirm --onefile --name Swipeout ^
  --icon "%~dp0assets\swipeout.ico" ^
  --add-data "%~dp0static;static" ^
  --hidden-import pythoncom ^
  --hidden-import win32com ^
  --hidden-import win32com.client ^
  --hidden-import win32com.shell ^
  --hidden-import comtypes ^
  --hidden-import comtypes.client ^
  --hidden-import comtypes.gen ^
  --specpath build --workpath build --distpath dist ^
  server.py || exit /b 1
echo.
echo Built dist\Swipeout.exe
pause
