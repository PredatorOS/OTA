# PredatorOS Apex — Official Website

Static, zero-build-step official website for **PredatorOS Apex (Android 17)** that automatically synchronizes supported devices, Full & Delta Patch downloads, SHA-256 checksums, signing fingerprints, and release highlights from [`PredatorOS/OTA`](https://github.com/PredatorOS/OTA).

## Deploy on Proxmox ReCasaOS VM (`predator-web` Nginx)

```bash
rm -rf /DATA/predatoros/web/* /DATA/predatoros/web/.git
git clone -b website --single-branch https://github.com/PredatorOS/OTA.git /DATA/predatoros/web
```

To pull future website updates:
```bash
git -C /DATA/predatoros/web pull
```

## Adding a New Device

No website edits are required:
1. Add the device entry to `PredatorOS/OTA/official_devices.json` and `PredatorOS/OTA/devices_metadata.json`.
2. Commit `<codename>.json` and `whatsnew/<codename>.json` to `PredatorOS/OTA`.
3. The website automatically discovers and renders the new device with Full ROM & Delta Patch downloads.
