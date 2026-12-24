# APIDACS Installer Package v1.0.0

## Install on Windows
Double-click `installers\windows\install-windows.bat` (or run `powershell -ExecutionPolicy Bypass -File installers\windows\install-windows.ps1`).

## Install on macOS
Double-click `installers/macos/install-macos.command` in Finder, or build a signed/distributable `.pkg`:
```bash
bash installers/macos/build-pkg.sh
```

## Install on Linux
Run:
```bash
bash installers/linux/install-linux.sh
```
Or build a `.deb` package on Debian/Ubuntu:
```bash
bash installers/linux/build-deb.sh
sudo dpkg -i dist-installers/apidacs_1.0.0_amd64.deb
```

## Adding Your Icon Later
Drop `icon.ico` (Windows), `icon.icns` (macOS), and `icon.png` (Linux) into `assets/icons/` and re-run your OS installer or `npm run build:pkg`.
