# PredatorOS Source Changelog

> Automatically generated from `PredatorOS` (`celerity`) · Last updated: 2026-12-14 15:13 UTC

## 2026-12-14

- **[System Updater]** Updater: Add in-app PredatorOS source changelog viewer ([`af3c212`](https://github.com/PredatorOS/packages_apps_Updater/commit/af3c212039f40431b852d951c05f808f08a0acac) — Victory Herawidatama)
- **[System Updater]** Updater: Use brand logo buttons in Donate dialog ([`8fddf5b`](https://github.com/PredatorOS/packages_apps_Updater/commit/8fddf5b42a2a41580239f7622f4c7dba0c191817) — Victory Herawidatama)
- **[System Updater]** Updater: Add Donate button and PredatorOS donation channels dialog ([`71ca0f5`](https://github.com/PredatorOS/packages_apps_Updater/commit/71ca0f5f4c6e0614c203434c025f6b818a3f9570) — Victory Herawidatama)
- **[System Updater]** Updater: Add App Drawer launcher icon and fix automatic update notifications ([`7e58c28`](https://github.com/PredatorOS/packages_apps_Updater/commit/7e58c28e5d5b024f29f4c5d9ad462b0a7d7c1643) — Victory Herawidatama)
- **[Settings]** Settings: Add a toggle for High touch polling rate ([`20df3f1`](https://github.com/PredatorOS/packages_apps_Settings/commit/20df3f1852961649110067d31b59ac0eecdeeb9b) — Victory Herawidatama)
- **[Launcher]** Launcher3: Fix Tilt Stack Z-order flicker on swipe-up settle and tap ([`deaebf6`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/deaebf6d5326d634131098bb98aa65790cdabc8f) — Victory Herawidatama)
- **[Launcher]** Launcher3: Fix Tilt Stack launch clipping glitch and detached live-tile chip ([`862e610`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/862e61081b8ce10b6495b04cdea07cda33177f3c) — Victory Herawidatama)

## 2026-12-10

- **[Frameworks]** services: Add PredatorBackupService and per-app SSAID backup hooks ([`800e0b3`](https://github.com/PredatorOS/frameworks_base/commit/800e0b32bb34c26ceefe42bf15fe582a38c6895c) — Victory Herawidatama)
- **[SEPolicy]** sepolicy: Allow PredatorBackupService and installd streaming backup ([`ec86d99`](https://github.com/PredatorOS/system_sepolicy/commit/ec86d991a3a7bb8dc65cb8b46d2ee81707f43b6a) — Victory Herawidatama)
- **[Frameworks Native]** installd: Add streaming app data backup and restore support ([`53bcc71`](https://github.com/PredatorOS/android_frameworks_native/commit/53bcc71cf1fc0c96b932c0b111bc55637eecade7) — Victory Herawidatama)

## 2026-12-09

- **[Settings]** Settings: Fix search highlight crash in HighlightablePreferenceGroupAdapter ([`ca79d37`](https://github.com/PredatorOS/packages_apps_Settings/commit/ca79d37897f99debc6b6cf0bef0ec3549cc3dd2e) — Victory Herawidatama)
- **[Vendor]** build: Prioritize Delta OTA and <device>.json commit before Full/target_files upload ([`f75237c`](https://github.com/PredatorOS/android_vendor_aospa/commit/f75237cc948531913d4133a4f3026ef89daf84dd) — Victory Herawidatama)
- **[Vendor]** aospa: add flags OFFICIAL Maintainer for Annibale and Zorn ([`e9dcb16`](https://github.com/PredatorOS/android_vendor_aospa/commit/e9dcb16ee1e40e2d3cbf2a14545edc03ee98909d) — Feel Project Alone)
- **[Vendor]** build: Auto-archive previous <device>.json builds into archive/<device>.json ([`b08603e`](https://github.com/PredatorOS/android_vendor_aospa/commit/b08603e44d3b85ad0a59fd60707cc77a1430a5a4) — Victory Herawidatama)
- **[Vendor]** build: Auto-commit <device>.json to PredatorOS/OTA in publish_ota.sh ([`4271e92`](https://github.com/PredatorOS/android_vendor_aospa/commit/4271e922caadc63ada5eeabdc11251592e0682c2) — Victory Herawidatama)

## 2026-12-08

- **[Vendor]** build: Support --delta auto to resolve or pull the latest base target_files ([`e76f28a`](https://github.com/PredatorOS/android_vendor_aospa/commit/e76f28aeb8d277e875f1c9276b181134c877e740) — Victory Herawidatama)
- **[Vendor]** build: Auto-split target_files > 9.5 GB into 4 GB chunks with SHA-256 manifest for SourceForge ([`02ec0ee`](https://github.com/PredatorOS/android_vendor_aospa/commit/02ec0ee317ed784e4513f133b700fc6648a08de3) — Victory Herawidatama)
- **[Vendor]** build: Default to SourceForge full+target_files and smart GitHub Releases delta routing ([`785f6e3`](https://github.com/PredatorOS/android_vendor_aospa/commit/785f6e3411049d2a90b1f8bebe65821f845f09ab) — Victory Herawidatama)
- **[Vendor]** build: Upgrade publish_ota.sh with full-auto Google Drive relay and zstd hot cache ([`c4595f2`](https://github.com/PredatorOS/android_vendor_aospa/commit/c4595f2be4966b1fca8d33d36d990c2ba0db73bd) — Victory Herawidatama)
- **[Vendor]** build: Add publish_ota.sh for ReCasaOS archival, retention, and OTA publishing ([`396b344`](https://github.com/PredatorOS/android_vendor_aospa/commit/396b3443b27ed26bd1cfa4586ebbd33af25d254a) — Victory Herawidatama)

## 2026-12-07

- **[Vendor]** build: Emit os_patch_level and support --delta-url in OTA JSON generator ([`61b8515`](https://github.com/PredatorOS/android_vendor_aospa/commit/61b85152bd324388d1ff1369945389f5679c4cb6) — Victory Herawidatama)
- **[System Updater]** Updater: Fix stale installed updates, add Patch/Full switcher, and redesign for PredatorOS Apex ([`749c22c`](https://github.com/PredatorOS/packages_apps_Updater/commit/749c22cba26cc84bb00954653043a545e8a251ff) — Victory Herawidatama)
- **[Vendor]** build.sh: Append UTC build time (-HHMM) to output package filenames ([`6f9db18`](https://github.com/PredatorOS/android_vendor_aospa/commit/6f9db186b030e79c7e4c577165e5b236d96ff531) — Victory Herawidatama)
- **[device qcom common]** common: Enable UFS BSG framework for bootctrl / librecovery_updater ([`b6b902e`](https://github.com/PredatorOS/device_qcom_common/commit/b6b902ea6641853cced5d9adc99c9a48b4f4f742) — Victory Herawidatama)
- **[Vendor]** build.sh: Use full partition images for boot/init_boot/recovery/vbmeta in delta OTAs ([`0399336`](https://github.com/PredatorOS/android_vendor_aospa/commit/0399336b61de15c76a167beaf876bbded472b14f) — Victory Herawidatama)
- **[Bionic]** bionic: Do not cache ROM hiding state while cmdline is <pre-initialized> ([`2a6c97f`](https://github.com/PredatorOS/bionic/commit/2a6c97f8dbecef6026363a9599e6f5ebcc799f25) — Victory Herawidatama)
- **[Vendor]** build.sh: Support inline signing with delta OTA and target_files archiving ([`7065cba`](https://github.com/PredatorOS/android_vendor_aospa/commit/7065cbab690ae41f4f0ad983c4455f7de918ea52) — Victory Herawidatama)

## 2026-12-06

- **[Telephony]** Complete fix for StackOverflowError in SatelliteEntitlementController ([`1f0f3a3`](https://github.com/PredatorOS/packages_services_Telephony/commit/1f0f3a3b46df775cec0ae7d7c89c705d7c1157fd) — Venkatesh Jamge)
- **[MediaProvider]** RESTRICT AUTOMERGE Restrict OEM metadata access in SQL query clauses ([`589fd3a`](https://github.com/PredatorOS/packages_providers_MediaProvider/commit/589fd3a9dd5ebbb1d16874c987cefc3e3d86521c) — Riya Maheshwari)
- **[Vendor]** release: Bump security patch level to 2026-12-05 (android-security-17.0.0_r4) ([`3f262d3`](https://github.com/PredatorOS/android_vendor_aospa/commit/3f262d355d44df6db1b09f027df7da306fdfc637) — Victory Herawidatama)
- **[Release Config]** release: Bump cp2a security patch level to 2026-12-05 (android-security-17.0.0_r4) ([`71beaa3`](https://github.com/PredatorOS/android_build_release/commit/71beaa3d5eed3cd2b15704c636a44a299edcc20b) — Victory Herawidatama)
- **[Frameworks]** Disallow static shared library with different declaring package name ([`4351d11`](https://github.com/PredatorOS/frameworks_base/commit/4351d1141ea0b6630f952299cc0d5f138fb5cae3) — Sanjana Sunil)
- **[Frameworks]** Prevent IWindow binder leakage and enforce caller UIDs ([`132f1ca`](https://github.com/PredatorOS/frameworks_base/commit/132f1cad685d09f0b8a37d99494e23b98500485b) — Duy Truong)
- **[Frameworks]** RollbackManager: clamp rollbackLifetimeMillis to max 365 days ([`f5617c9`](https://github.com/PredatorOS/frameworks_base/commit/f5617c9c64c8045ffd178fed96cf251cde76901f) — Harshit Mahajan)
- **[Frameworks]** Ensure stale successful face auth cannot bypass SLD ([`9949568`](https://github.com/PredatorOS/frameworks_base/commit/9949568baeb6fe2260095a454a7eeb629ba8002a) — Diya Bera)
- **[Frameworks]** Fix RollbackManager vulnerability letting INSTALL_PACKAGES holders commit Mainline rollbacks ([`f078a7c`](https://github.com/PredatorOS/frameworks_base/commit/f078a7cfbc0dba85ab738cc45b498fa2b7ea7563) — Duy Truong)
- **[Frameworks]** Fix RollbackPackageHealthObserver tests for strict fallback gating ([`56d8e81`](https://github.com/PredatorOS/frameworks_base/commit/56d8e81eb04b6f2f8c431ab8e32357e51aa56056) — Harshit Mahajan)
- **[Wifi]** [wifi] Restrict Wi-Fi Aware multi-peer network access to active NDP UIDs ([`be02e99`](https://github.com/PredatorOS/packages_modules_Wifi/commit/be02e99cd192846c8c5b4bbdf6e506fb9da603c4) — Nate Jiang)
- **[Nfc]** Fix Bluetooth pairing consent bypass in NFC handover ([`f14cbfa`](https://github.com/PredatorOS/packages_modules_Nfc/commit/f14cbfad3c5d8bafb9960dc162281560a780d4ad) — Duy Truong)
- **[Nfc]** Prevent OOB write and OOB read in NFCEE discovery request ([`d66d234`](https://github.com/PredatorOS/packages_modules_Nfc/commit/d66d234b975b0fd8dd853f0dfd4cfb6f7169846f) — Varad Vanga)
- **[Frameworks Native]** Fix touch occlusion bypass via closed input channels ([`a64b1ec`](https://github.com/PredatorOS/android_frameworks_native/commit/a64b1ecee828167f45d1a198315d5c0bfbeaca56) — Duy Truong)
- **[Media & Audio]** MPEG4Extractor: Fix sample size boundary check in fragmentedRead ([`e9d1d76`](https://github.com/PredatorOS/frameworks_av/commit/e9d1d76d112845970bbc514029454df99f69de44) — Sohail Nagaraj)
- **[Media & Audio]** Fix OOB read in C2SoftApvDec due to mismatched frame dimensions ([`39a4900`](https://github.com/PredatorOS/frameworks_av/commit/39a4900adef679671113dfe8e31ff30e88c298eb) — Fyodor Kyslov)
- **[vendor aospa-priv keys-template]** README: Update signing keys instructions for PredatorOS ([`8d50a5e`](https://github.com/PredatorOS/vendor_aospa-priv_keys-template/commit/8d50a5e4582f11644722b9843116ca1da80973c7) — Victory Herawidatama)
- **[vendor aospa-priv keys-template]** keys: Add PredatorOS signing keys template (vendor/aospa-priv/keys) ([`ec55940`](https://github.com/PredatorOS/vendor_aospa-priv_keys-template/commit/ec559400c9321c5e606f66caf3abf68d7ed75cbc) — Victory Herawidatama)
- **[Frameworks]** SystemUI: Fix lockscreen stack UDFPS overlap and invisible Shade notifications ([`8808694`](https://github.com/PredatorOS/frameworks_base/commit/88086948b609a13a9f9ed9b49af0a556e010eb72) — Victory Herawidatama)
- **[Settings]** Settings: Update fallback static default wallpaper to PredatorOS Apex 1.0 ([`0434f37`](https://github.com/PredatorOS/packages_apps_Settings/commit/0434f37f73838575b92ef4161e7676b4c50f76b7) — Victory Herawidatama)
- **[Frameworks]** core: res: Set PredatorOS Apex 1.0 default wallpaper assets ([`a905032`](https://github.com/PredatorOS/frameworks_base/commit/a905032782bf8f9fe7138f273362f963ead5bc80) — Victory Herawidatama)
- **[Vendor]** aospa: Set PredatorOS Apex 1.0 dark steel default wallpaper (phone & tablet) ([`50af9d7`](https://github.com/PredatorOS/android_vendor_aospa/commit/50af9d745d89db1e396e4f2a6d75ed4b7be116bd) — Victory Herawidatama)

## 2026-12-05

- **[Settings]** Settings: Redesign homepage with PredatorOS Live Bento Dashboard & Monet Squircle icons ([`95ae002`](https://github.com/PredatorOS/packages_apps_Settings/commit/95ae002fc99b625d61a39f6b00fcef9c76481993) — Victory Herawidatama)
- **[Settings]** Settings: Fix invisible Connected devices icon and restore en-* titles ([`ed5ee25`](https://github.com/PredatorOS/packages_apps_Settings/commit/ed5ee2556c005ebd292b55a613c9b8cb16875f18) — Victory Herawidatama)
- **[Settings]** Settings: Fix broken homepage rows, restore Expressive badges, and reorganize top-level cards ([`3865635`](https://github.com/PredatorOS/packages_apps_Settings/commit/38656354a7f4b4f75b8888e2599d638dfd6ac71e) — Victory Herawidatama)
- **[power]** power: sun: Align sun powerhint.xml opcodes with 2-cluster layout ([`d002c29`](https://github.com/PredatorOS/vendor_qcom_opensource_power/commit/d002c29187a1b219970477e92a380a400be1f358) — Victory Herawidatama)
- **[device qcom common]** perf: sun: Fix 2-cluster mapping and drop unsupported storage clk_scaling ([`c2ce4d4`](https://github.com/PredatorOS/device_qcom_common/commit/c2ce4d4d652a29ca841a74d6d34df982dc785188) — Victory Herawidatama)

## 2026-12-04

- **[hardware qcom thermal]** thermal: Support fallback SKIN sensors and DISPLAY sensor on sun ([`0f7560d`](https://github.com/PredatorOS/android_hardware_qcom_thermal/commit/0f7560d705f06763cf1b21a3f822b5280116228c) — Victory Herawidatama)
- **[device qcom common]** perf: sun: Fix bus_dcvs LLCC/DDR/memlat and storage sysfs nodes ([`3d99380`](https://github.com/PredatorOS/device_qcom_common/commit/3d9938095550222fa8c7869df32a8997ba4e01bc) — Victory Herawidatama)
- **[Launcher]** Launcher3: Fix Tilt stack card overlap/clipping and Grid recents scrolling ([`2d350bf`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/2d350bf43c2a727e8a3e081d4cc8bf80cddfadbc) — Victory Herawidatama)
- **[Settings]** Settings: Fix getMainExecutor import in MyDeviceInfoFragment ([`1850f09`](https://github.com/PredatorOS/packages_apps_Settings/commit/1850f0947f1f7ce919163deaa102b0ecc8192282) — Feel Project Alone)
- **[Nfc]** Nfc: Honor sys.smgtools.nfc_sak and sys.smgtools.nfc_atqa overrides ([`da4b3f3`](https://github.com/PredatorOS/packages_modules_Nfc/commit/da4b3f389588f4c0b4a22e7b71919be0f695e049) — Feel Project Alone)
- **[Frameworks]** services: Add framework-level mock location hider for SMGTools ([`65870b7`](https://github.com/PredatorOS/frameworks_base/commit/65870b72f5427e0044628d72954f754e701febe7) — Feel Project Alone)
- **[Media & Audio]** fixup! Camera: Skip stream size check for whitelisted apps ([`135cece`](https://github.com/PredatorOS/frameworks_av/commit/135cece913d20a332ce626e6fef6951ae81cafe7) — Arian)

## 2026-12-03

- **[Vendor]** products: Point device beans manifests to PredatorOS org repositories ([`8c8433f`](https://github.com/PredatorOS/android_vendor_aospa/commit/8c8433f4bd42254f79264a5ad4d2032704d2b18a) — Victory Herawidatama)
- **[packages inputmethods LatinIME]** LatinIME: Rebrand to Predator Keyboard (com.predator.inputmethod.latin) ([`f14deba`](https://github.com/PredatorOS/packages_inputmethods_LatinIME/commit/f14debaebc3dbd2b2b797be06be9babe281f3955) — Victory Herawidatama)
- **[Settings]** Settings: Rebrand to PredatorOS with NuswantaraOS Bento homepage, About Phone spec dashboard, and PredatorWings integration ([`a1b3f52`](https://github.com/PredatorOS/packages_apps_Settings/commit/a1b3f5289db4038b6b5d394afd4f54091a36c9e9) — Victory Herawidatama)
- **[Frameworks]** base: Update PredatorWings and PredatorDex package hooks for PredatorOS ([`c043cb5`](https://github.com/PredatorOS/frameworks_base/commit/c043cb50ab2afbfff64371742db60d22da2df39e) — Victory Herawidatama)
- **[System Updater]** Updater: Rebrand to PredatorOS Updater (org.predatoros.updater) ([`7ad23b3`](https://github.com/PredatorOS/packages_apps_Updater/commit/7ad23b324c0c4d15f98b61f2b043515ddf459c45) — Victory Herawidatama)
- **[Launcher]** Launcher3: Rebrand to Predator Launcher and link PredatorDexLauncher ([`4a9016d`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/4a9016d5e37f0e8980d638c588c5d57a20bd3e2d) — Victory Herawidatama)
- **[Dialer]** Dialer: Rebrand to PredatorOS Dialer (com.predator.dialer) ([`9077fac`](https://github.com/PredatorOS/packages_apps_Dialer/commit/9077facf29bb6e9baf1e0b19969de190739bc44c) — Victory Herawidatama)
- **[Bionic]** bionic: Rebrand ROM hiding allowlist and properties for PredatorOS ([`3e0e977`](https://github.com/PredatorOS/bionic/commit/3e0e9770d7deb5db262cd9939df15320f7626eb9) — Victory Herawidatama)
- **[Frameworks]** core: pif: Virtualize boot/build props and test-keys signature in DroidGuard ([`d59d9d5`](https://github.com/PredatorOS/frameworks_base/commit/d59d9d58811d3b747b1dd5b8e24785b23d97fa94) — feelalone3)
- **[Frameworks]** Keybox: Extract a keybox from a capture ([`c8885bd`](https://github.com/PredatorOS/frameworks_base/commit/c8885bd021ff5c64f4f544b38ed342e40bee2ef1) — Oscar)
- **[Frameworks]** base: rkp: Log certificate verification failure details ([`63fd45f`](https://github.com/PredatorOS/frameworks_base/commit/63fd45f965a4a676ca8cff91347f1ed523d086d9) — feelalone3)
- **[Frameworks]** TrickyStore: Leave oversized attestation challenges to Keystore ([`e4abd42`](https://github.com/PredatorOS/frameworks_base/commit/e4abd4272cad92a632b06a3cb898b07c10534f90) — Oscar)
- **[Frameworks]** core: trickystore: Derive attestation version from spoofed first API level ([`83eb9fe`](https://github.com/PredatorOS/frameworks_base/commit/83eb9fed872d527f799e49990c73502a02fab4b4) — Pranav Vashi)
- **[Frameworks]** base: Generate a certificate when attestation keys are missing ([`3b6f1cb`](https://github.com/PredatorOS/frameworks_base/commit/3b6f1cb5485dec4c9d5474158256170453e39833) — Oscar)
- **[Frameworks]** core: trickystore: Cache module hash and KeyMint version probes ([`3811f99`](https://github.com/PredatorOS/frameworks_base/commit/3811f999aed2827a083433a1e8bf6bc66651b132) — Pranav Vashi)
- **[Frameworks]** core: trickystore: Harden software-attestation eligibility and leaf serial ([`2c951e9`](https://github.com/PredatorOS/frameworks_base/commit/2c951e9173cabda0a6171791dbee549a6c4a28a7) — Pranav Vashi)
- **[Frameworks]** core: trickystore: Optimize RSA certificate signing using CRT parameters ([`27a9137`](https://github.com/PredatorOS/frameworks_base/commit/27a913785c1e8e12ab1d7a23d601108bb8dbb087) — Pranav Vashi)
- **[Frameworks]** core: trickystore: Override attestation ID tags from PIF build fields ([`1485b3c`](https://github.com/PredatorOS/frameworks_base/commit/1485b3c871b143c4fd6d40b0aeb661c73fefe633) — Pranav Vashi)
- **[Frameworks]** core: trickystore: Prefer vendor patch prop ([`0c7b2d9`](https://github.com/PredatorOS/frameworks_base/commit/0c7b2d936ecac4417c438b43d9b43e49c8abdc6c) — Pranav Vashi)
- **[Frameworks]** trickystore: Expose keybox and patch level validators ([`f9927ea`](https://github.com/PredatorOS/frameworks_base/commit/f9927ea3bebb92d52dde4d52583e172f9a153a59) — Joey)
- **[Frameworks]** core: trickystore: Fix spoof on binder chain probe ([`95322fe`](https://github.com/PredatorOS/frameworks_base/commit/95322fe0804361dd5ee430214c860c98e430c7cb) — Pranav Vashi)
- **[Frameworks]** core: trickystore: Treat zeroed boot hash as missing and persist boot key/hash ([`75c7a20`](https://github.com/PredatorOS/frameworks_base/commit/75c7a202e5bae7e418aed7b92db47070b0be78bc) — Joey)
- **[Frameworks]** core: trickystore: Resolve current user with system identity and restart GMS family on RKP change ([`2a02756`](https://github.com/PredatorOS/frameworks_base/commit/2a02756dcbdbad28227df5261d01e8d2de3e0e89) — Yuan Tong)
- **[Frameworks]** trickystore: Harden keybox parsing ([`0c54b70`](https://github.com/PredatorOS/frameworks_base/commit/0c54b70d75498c585d2b5d7e75f2d048d6e1cb5c) — Joey)
- **[Frameworks]** trickystore: Keep the loaded keyboxes when none is usable ([`0786575`](https://github.com/PredatorOS/frameworks_base/commit/0786575bb96a37898a039deea2879871cb3ae099) — Joey)
- **[Settings]** Settings: TrickyStore: Hide unsupported device RKP and use framework patch validator ([`dd435c8`](https://github.com/PredatorOS/packages_apps_Settings/commit/dd435c809c93d01c6a685e69ab3b88a98051e864) — Joey)
- **[Settings]** Settings: TrickyStore: Extract and validate keybox on import ([`bedc6d1`](https://github.com/PredatorOS/packages_apps_Settings/commit/bedc6d1a984c601ff1dddf34053ba878d59fe745) — Oscar)
- **[Settings]** Settings: TrickyStore: Add keybox export (including Duck RKP) ([`8f0cccc`](https://github.com/PredatorOS/packages_apps_Settings/commit/8f0cccce5ae37286e48d70e37785620eb373706e) — Oscar)
- **[Settings]** Settings: TrickyStore: Add keybox details (including Duck RKP) ([`1ce4ca8`](https://github.com/PredatorOS/packages_apps_Settings/commit/1ce4ca89d182ee1044e024f857e394a96374b10d) — Pranav Vashi)

## 2026-12-02

- **[Media & Audio]** Effects: Do not suspend the OPlus AudioX effect ([`2aea1a8`](https://github.com/PredatorOS/frameworks_av/commit/2aea1a8c6453e3c2223bc81d531540591261572e) — Saikiran)

## 2026-12-01

- **[Bluetooth]** Merge tag 'LA.QSSI.17.0.r1-13000-qssi.0' of https://git.codelinaro.org/clo/la/platform/packages/modules/Bluetooth into celerity ([`bbce365`](https://github.com/PredatorOS/packages_modules_Bluetooth/commit/bbce365e7c125e6a5135ea9e2ee71687b7c56974) — Saikiran)
- **[commonsys-intf display]** Merge tag 'LA.QSSI.17.0.r1-13000-qssi.0' of https://git.codelinaro.org/clo/la/platform/vendor/qcom-opensource/display-commonsys-intf into celerity ([`1541082`](https://github.com/PredatorOS/vendor_qcom_opensource_commonsys-intf_display/commit/15410829b76904c7cb8357be18108c114eaf850b) — Saikiran)
- **[Wifi]** Merge tag 'LA.QSSI.17.0.r1-13000-qssi.0' of https://git.codelinaro.org/clo/la/platform/packages/modules/Wifi into celerity ([`3beac44`](https://github.com/PredatorOS/packages_modules_Wifi/commit/3beac445c4738f5a2a4d7930b5e38e38a4fc91d3) — Saikiran)
- **[Nfc]** Merge tag 'LA.QSSI.17.0.r1-13000-qssi.0' of https://git.codelinaro.org/clo/la/platform/packages/modules/Nfc into celerity ([`8341890`](https://github.com/PredatorOS/packages_modules_Nfc/commit/8341890805fc6321db9b48c2bf11d9688e99a58f) — Saikiran)
- **[Telephony]** Merge tag 'LA.QSSI.17.0.r1-13000-qssi.0' of https://git.codelinaro.org/clo/la/platform/frameworks/opt/telephony into celerity ([`b861314`](https://github.com/PredatorOS/frameworks_opt_telephony/commit/b861314df6802a2a45be9cae51875675b099a39a) — Saikiran)
- **[Frameworks Native]** Merge tag 'LA.QSSI.17.0.r1-13000-qssi.0' of https://git.codelinaro.org/clo/la/platform/frameworks/native into celerity ([`e0bf830`](https://github.com/PredatorOS/android_frameworks_native/commit/e0bf830cfa5bea75c62044d0c6665ac655d7576e) — Saikiran)
- **[Media & Audio]** Merge tag 'LA.QSSI.17.0.r1-13000-qssi.0' of https://git.codelinaro.org/clo/la/platform/frameworks/av into celerity ([`a72bb55`](https://github.com/PredatorOS/frameworks_av/commit/a72bb551abcc0708922f42b2664b98ecdce19947) — Saikiran)
- **[external wpa supplicant 8]** Merge tag 'LA.QSSI.17.0.r1-13000-qssi.0' of https://git.codelinaro.org/clo/la/platform/external/wpa_supplicant_8 into celerity ([`6db6085`](https://github.com/PredatorOS/external_wpa_supplicant_8/commit/6db60855bcb8f0dbcc165174bb3ed526c5cd9593) — Saikiran)
- **[Build System]** Merge tag 'LA.QSSI.17.0.r1-13000-qssi.0' of https://git.codelinaro.org/clo/la/platform/build_repo into celerity ([`59303d5`](https://github.com/PredatorOS/build_make/commit/59303d5a76244ab2c9b689ed813ddb1a8f2b4d23) — Saikiran)
- **[art]** Merge tag 'LA.QSSI.17.0.r1-13000-qssi.0' of https://git.codelinaro.org/clo/la/platform/art into celerity ([`87efeb0`](https://github.com/PredatorOS/art/commit/87efeb0aa1d06fbda27b8a300840403f9197947e) — Saikiran)
- **[Bionic]** bionic: Fix the kernel mount view UID cast ([`631f652`](https://github.com/PredatorOS/bionic/commit/631f652d9ae2213c3a00f05a4c736154186a22c3) — Saikiran)
- **[Launcher]** Launcher3: Restart after switching themed icons in the drawer ([`2c6db30`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/2c6db303a377884ae51369ffd11734871c9939f5) — Saikiran)
- **[Launcher]** Launcher3: Say where themed icons are turned on ([`524bb97`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/524bb97878c35c656a64e309a0d08ac121199afb) — Saikiran)
- **[SystemUI Libs]** iconloaderlib: Let custom themed icon colors override the Nothing style ([`e57d0de`](https://github.com/PredatorOS/frameworks_libs_systemui/commit/e57d0de20bebe625b36c1d877568680d46308c3e) — Saikiran)
- **[Launcher]** Launcher3: Add themed icon customization ([`a519f99`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/a519f9946628d30ae8096e7024784941d3f8eb83) — Ghosuto)
- **[Launcher]** Launcher3: Add a 4x6 app grid ([`6cf48c0`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/6cf48c04d31ba389794f69adaa6cf4fd68ef7992) — Ghosuto)
- **[SystemUI Libs]** iconloaderlib: Add themed icon color presets and scale ([`2ee2085`](https://github.com/PredatorOS/frameworks_libs_systemui/commit/2ee2085b0636b7706508c46b2b7e5dfb9abc1fe7) — Ghosuto)
- **[Settings]** Settings: Add the Lunaris battery usage graphs ([`1ed8be0`](https://github.com/PredatorOS/packages_apps_Settings/commit/1ed8be04cb4c468c60e890838f87e39c98b0c3ca) — Ghosuto)
- **[Settings]** Settings: Add a lock screen carrier label page ([`2010305`](https://github.com/PredatorOS/packages_apps_Settings/commit/20103050367fe5560e5f5d65c8dd698bf1ba5dd4) — Pranav Vashi)

## 2026-11-30

- **[Bionic]** bionic: Defer to the kernel mount view when zygote enables it ([`694dcd4`](https://github.com/PredatorOS/bionic/commit/694dcd401126da40094e9bebd1ab6327cf2b05ce) — Saikiran)
- **[Settings]** Settings: Add Lunaris Bar settings ([`6884c8e`](https://github.com/PredatorOS/packages_apps_Settings/commit/6884c8e46b707a68431bdfa4928b11b41c651058) — Ghosuto)
- **[Settings]** Settings: DynamicIsland: Add the media seekbar style picker ([`85bbccb`](https://github.com/PredatorOS/packages_apps_Settings/commit/85bbccbca7f746ca3e59f2bdc8c6900156907f76) — Ghosuto)
- **[Settings]** Settings: DynamicIsland: Add a ColorOS glass cards switch ([`de55054`](https://github.com/PredatorOS/packages_apps_Settings/commit/de55054be26d39c0a832a5003b1ee9c2e2bf486d) — Saikiran)
- **[Bluetooth]** avrcp: Handle command timeouts and reopen the acceptor handle on reconnect ([`7d0a551`](https://github.com/PredatorOS/packages_modules_Bluetooth/commit/7d0a551faabc0ca87a9b54960cacb4122c6061b8) — Saikiran)
- **[SEPolicy]** sepolicy: Let apps open their own memfd and tmpfs files ([`059bf2e`](https://github.com/PredatorOS/system_sepolicy/commit/059bf2e398796881c0ffe05b9ff4129ef0ce2b89) — Saikiran)
- **[Frameworks Native]** surfaceflinger: RefreshRateOverlay: Arm the panel rate counter only while polling ([`73c73c7`](https://github.com/PredatorOS/android_frameworks_native/commit/73c73c778966a426bd49654c4828a337e7771fc5) — Saikiran)
- **[Frameworks Native]** surfaceflinger: RefreshRateOverlay: optional panel refresh rate source ([`40b9ff2`](https://github.com/PredatorOS/android_frameworks_native/commit/40b9ff2beb9adae54b47bf2552ea5fb0a6a4881d) — elpaablo)
- **[Settings]** Settings: DynamicIsland: Allow cards over the cutout and adjust their padding [2/2] ([`7899ca9`](https://github.com/PredatorOS/packages_apps_Settings/commit/7899ca9bf551d04cb29b6090ae200f9a5bbab57d) — Ghosuto)

## 2026-11-29

- **[Media & Audio]** Effects: Do not allow SW dolby effect to be supsended ([`8ed0e1f`](https://github.com/PredatorOS/frameworks_av/commit/8ed0e1fad5fd45364840292416d4c8cf8c07cdac) — Ghosuto)

## 2026-11-28

- **[external jemalloc-new]** Restore stats dumping for all size classes ([`a685c7a`](https://github.com/PredatorOS/android_external_jemalloc-new/commit/a685c7a3038b7df23f27cf51d8886fd36cd8f102) — Saikiran)
- **[Bionic]** bionic: Add reallocarray to the Scudo dispatch table ([`3ac4b9f`](https://github.com/PredatorOS/bionic/commit/3ac4b9ff9909cfb897b20739df8be3666a006c43) — Saikiran)
- **[Bionic]** reducing decay time for performance ([`9e130a2`](https://github.com/PredatorOS/bionic/commit/9e130a2ebc66a8a0d8e7b749ace45aa34ca63b95) — rmp22)
- **[Bionic]** dual allocator support (jemalloc default + Scudo fallback) ([`58d156b`](https://github.com/PredatorOS/bionic/commit/58d156b632f5f5f015281ccaa58d530fc7605714) — Dmitry Muhomor)
- **[art]** jit performance tuning ([`f9215ea`](https://github.com/PredatorOS/art/commit/f9215eaea6e159b860889dcd53b80b306aefc88c) — rmp22)
- **[art]** add jit pc range cache ([`dc165f0`](https://github.com/PredatorOS/art/commit/dc165f0b15d532932d6df8c1777d637d304a6582) — rmp22)
- **[art]** always use speed profile for large apps ([`6d97ca0`](https://github.com/PredatorOS/art/commit/6d97ca07316537d95143ef918307e01c0be60737) — rmp22)
- **[art]** use ldp/stp for arm64 native call args ([`5ab1818`](https://github.com/PredatorOS/art/commit/5ab1818959fd8271b685bc5819839122a4b70cdb) — rmp22)
- **[art]** batch cmc sigbus prefetch ([`509fbbd`](https://github.com/PredatorOS/art/commit/509fbbdd1956c5745520d737d0c13f7da0e692ae) — rmp22)
- **[Build System]** Revert "afdo: further optimize AFDO modules" ([`a3664ab`](https://github.com/PredatorOS/build_soong/commit/a3664abb019fcf7d839c86238c9652ecb295557c) — Saikiran)
- **[System Updater]** Updater: Install incremental OTAs that match the running build ([`e7f4df3`](https://github.com/PredatorOS/packages_apps_Updater/commit/e7f4df35fc60f032b974f528fd671d158c49faf6) — Saikiran)
- **[Settings]** Settings: Add an app optimization page for Penguin Laboratory ([`92ec733`](https://github.com/PredatorOS/packages_apps_Settings/commit/92ec733ee1876cd288020d294cc2f3be81250842) — Saikiran)
- **[SEPolicy]** fixing dex2oat overcommit memory access ([`db4f4dd`](https://github.com/PredatorOS/system_sepolicy/commit/db4f4dd19a5c1324daa1190077c7711562addbf4) — rmp22)
- **[Build System]** gen_build_prop: Disable dalvik debugging in userdebug builds ([`aa7fcf8`](https://github.com/PredatorOS/build_soong/commit/aa7fcf8f0bba9663f31a8a3f4c2cf68385669c98) — Michael Bestas)
- **[Build System]** cc/lto: instr limit of 40 for explicit LTO modules ([`a9b6340`](https://github.com/PredatorOS/build_soong/commit/a9b6340e5df4bac34905ec0a0acd5ff7bf0c9765) — John Galt)
- **[Build System]** cc/lto: add property for not restricting instr limit ([`554bdb0`](https://github.com/PredatorOS/build_soong/commit/554bdb092e51ad9ff7d520a3dc72abec14e4cded) — John Galt)
- **[System Core]** init.rc: tune dirty data writebacks ([`59c3715`](https://github.com/PredatorOS/system_core/commit/59c3715c7b4deae27fa006e7ad2b94ce441a7374) — Juhyung Park)
- **[System Core]** task_profiles: Use foreground cpuset for SurfaceFlinger ([`046b583`](https://github.com/PredatorOS/system_core/commit/046b583dd9b531657336963d2e00d7461de3e758) — Jake Weinstein)
- **[Build System]** afdo: further optimize AFDO modules ([`0cd72f1`](https://github.com/PredatorOS/build_soong/commit/0cd72f147d9cc1a154c730539af857497d645602) — John Galt)
- **[Bionic]** libm: optimize fmodf ([`ac03de2`](https://github.com/PredatorOS/bionic/commit/ac03de23c858c855312f447ee6bb34cc045ad29e) — amishaw)
- **[Bionic]** Performance Optimization for memset using SIMD ([`36e3287`](https://github.com/PredatorOS/bionic/commit/36e3287619a53a293b8f98f5e0e336aae9deddef) — majianbo.666)
- **[Bionic]** libm: optimize roundf with bit-based fast path ([`2801b3c`](https://github.com/PredatorOS/bionic/commit/2801b3cb1fb07ff99d9606fd909788fc3a94f5f1) — Malladi Sriram Sastry)
- **[Bionic]** bionic: Fix the Oryon SIMD memset ifunc check and add its GNU property note ([`0732577`](https://github.com/PredatorOS/bionic/commit/0732577358073b42ae1bc97b68e5b6881166caa1) — Saikiran)
- **[art]** art: Optimize the entirity of ART for performance ([`f056547`](https://github.com/PredatorOS/art/commit/f0565476221726e67128869eec059cd01b5374df) — Vaisakh Murali)
- **[art]** art: Disable debug tracing on production builds ([`c662139`](https://github.com/PredatorOS/art/commit/c662139780566ab5a0ef30b07611d2333110bd1b) — Danny Lin)
- **[art]** art: Optimize IsPathologicalCase with unlikely hints ([`68222ed`](https://github.com/PredatorOS/art/commit/68222edcf356227869f5ed33c158088780aaac76) — Igor Putko)
- **[Frameworks Native]** Optimize transformhint updates to aviod buffer reallocation in BBQ. ([`31ed006`](https://github.com/PredatorOS/android_frameworks_native/commit/31ed00625d9000dd4b84188740b6d026a8ddb1ea) — jiayongqiang)
- **[device qcom common]** dlkm: Export Module.symvers for prebuilt techpack modules ([`647c2d7`](https://github.com/PredatorOS/device_qcom_common/commit/647c2d77528421df9d596b2e21642a8373f91c0c) — Saikiran)
- **[Launcher]** Launcher3: Show Personal, Work and Categories pills with a work profile ([`f5ef688`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/f5ef688df7d5e02f7dad8dd75ef27a7b7b30a154) — Saikiran)
- **[Launcher]** Launcher3: Keep the pause work apps button above the bottom search bar ([`0a65b28`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/0a65b28f1a4061796d75e6a2eec0430f4d15efef) — Saikiran)
- **[Settings]** Settings: Fade the homepage list into the page colour under the search bar ([`5b9170b`](https://github.com/PredatorOS/packages_apps_Settings/commit/5b9170b91b3203d45d604ce7bacb52b775467b9d) — Saikiran)
- **[Settings]** Settings: Tint the homepage search glass with the theme surface colour ([`0688525`](https://github.com/PredatorOS/packages_apps_Settings/commit/0688525928276599dbf641030a8d8da22cb4fb9a) — Saikiran)
- **[Launcher]** Launcher3: Draw the hotseat background behind the dock only ([`eed30fd`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/eed30fdbf6d5a29db6f61ba4d429de285ae69e76) — Saikiran)
- **[Launcher]** Launcher3: Fix rename crash from null activity in model writer ([`77e4cd3`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/77e4cd3d81ec33b132735bfc7833de9638b25417) — Saikiran)

## 2026-11-27

- **[Vendor Addons]** addons: Keep only the UDFPS icons and animations ([`1623fda`](https://github.com/PredatorOS/android_vendor_addons/commit/1623fdac04559800b56bde32b5af07e9f305715d) — Saikiran)

## 2026-11-26

- **[Launcher]** Launcher3: Resample wallpaper glass tiles when the workspace scrolls ([`f88efa4`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/f88efa4af4e21dfefc6b642e9293ca737d203e5b) — Saikiran)

## 2026-11-24

- **[Launcher]** Launcher3: Replay a taskbar stash animation that a racing transition dropped ([`9dada23`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/9dada23291c34aac24108ffaf456153c3dee6f8c) — Saikiran)
- **[Settings]** Settings: Remove the taskbar dock Liquid Glass switch ([`fd0d46c`](https://github.com/PredatorOS/packages_apps_Settings/commit/fd0d46cd4f42d780086c9ad9bbe559c5b4775545) — Saikiran)
- **[Launcher]** Launcher3: Draw the taskbar dock as the Lab navigator glass ([`59ceb69`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/59ceb69e9998b4d8d27aad6fa5f603fc865dd600) — Saikiran)
- **[Frameworks Native]** renderengine: Add the Lab navigator glass material for the taskbar dock ([`9029cc4`](https://github.com/PredatorOS/android_frameworks_native/commit/9029cc44302db006151bca66f10c7b6034b6bdee) — Saikiran)

## 2026-11-23

- **[Bluetooth]** audio_bluetooth_hw: Count our own writes when the session has no position ([`d2310a0`](https://github.com/PredatorOS/packages_modules_Bluetooth/commit/d2310a0f9b3cdf471dbd53913aeca9b70c13ddf1) — Saikiran)
- **[Bluetooth]** audio_bluetooth_hw: Allow building the stream without the HIDL fallback ([`e5f1061`](https://github.com/PredatorOS/packages_modules_Bluetooth/commit/e5f10619120cf032716b5ea70c5d52bf49e8beb6) — Saikiran)
- **[Launcher]** Launcher3: Draw the open folder from the blurred wallpaper copy ([`7ab7600`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/7ab76008f5b418b57a8e02cf8319fa4641277321) — Saikiran)
- **[commonsys-intf display]** Merge 2fac80cc8f25094c19a1bec1a64f8c0f62cdb5ae on remote branch ([`a689b27`](https://github.com/PredatorOS/vendor_qcom_opensource_commonsys-intf_display/commit/a689b27b1734b2beabc28e5d4b3770827854563b) — Linux Build Service Account)
- **[Wifi]** Merge eafbea94c4a6e4cad354cdf2fcfb055d60cc318d on remote branch ([`74f8226`](https://github.com/PredatorOS/packages_modules_Wifi/commit/74f8226943feb2cb49854ee7e9da382c5af57fb5) — Linux Build Service Account)
- **[Nfc]** Merge 35f73401374bc3463e251c06075a2f0e7890e6ac on remote branch ([`c5468cb`](https://github.com/PredatorOS/packages_modules_Nfc/commit/c5468cb5d601f331f007b94b90a91c2a371ba24e) — Linux Build Service Account)
- **[Bluetooth]** Merge 333fa429c1c55f0c8cd635104980f68baa5d5893 on remote branch ([`d5ee567`](https://github.com/PredatorOS/packages_modules_Bluetooth/commit/d5ee56770077aea9d7112df6ae90c3032a8b2414) — Linux Build Service Account)
- **[Telephony]** Merge 321c10939942b33597a1e0446a718d065c89adf8 on remote branch ([`05c85eb`](https://github.com/PredatorOS/frameworks_opt_telephony/commit/05c85eb6f7622cf0b0e0a70c67cd2a84dd66fd49) — Linux Build Service Account)
- **[Frameworks Native]** Merge fa3ea425f81c3a16ce746760894d5067b4ddd88d on remote branch ([`dc625a9`](https://github.com/PredatorOS/android_frameworks_native/commit/dc625a916a21d3efd693b77894cb7340adba955b) — Linux Build Service Account)
- **[Media & Audio]** Merge 24c05542c8c52d540b770e66a18ccdfe8b73348c on remote branch ([`7ed42e6`](https://github.com/PredatorOS/frameworks_av/commit/7ed42e6b1dc9809c4b15eda0d818c953ca48fb60) — Linux Build Service Account)
- **[external wpa supplicant 8]** Merge 7bf12ae9867274d51d20db40985f570d1921aeef on remote branch ([`1ffab2f`](https://github.com/PredatorOS/external_wpa_supplicant_8/commit/1ffab2f4301a45cf0163199cd89eb3c85d1af771) — Linux Build Service Account)
- **[Build System]** Merge 9845ffdcc1fc342c26459136bb507192ff3fd412 on remote branch ([`e793a36`](https://github.com/PredatorOS/build_make/commit/e793a36beb0fc0b676ef6af65644621accceecef) — Linux Build Service Account)
- **[art]** Merge 13b1215e8de4311c283b32fd7dc6026b1b3ab8ab on remote branch ([`3f6ff65`](https://github.com/PredatorOS/art/commit/3f6ff65191185e1bad6ac52d3072009e2e31212c) — Linux Build Service Account)
- **[Launcher]** Launcher3: Show shortcuts on 2x1 and 1x2 super icons ([`680d8c2`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/680d8c245f93df6436b1becc5c733545333fa646) — Saikiran)
- **[Launcher]** Launcher3: Frost home folders in-view and size capsule folders like ColorOS ([`f9e4f2f`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/f9e4f2f645b3f2855c268ce559c9ea19e7ba90f7) — Saikiran)
- **[Launcher]** Launcher3: Match drag outline and preview to the item that lands ([`aff12b8`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/aff12b8474ca1c5622d98f526a3340a22a70f775) — Saikiran)
- **[Launcher]** Launcher3: Draw dock and Search pill glass from a blurred wallpaper copy ([`81a30f9`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/81a30f98581052a429c66aa73a96fd736917ca7b) — Saikiran)
- **[Launcher]** Launcher3: Resize home apps by cells and fix large icon close animation ([`072bb25`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/072bb2562e817e8fc09befe8c6ebd5ac190de819) — Saikiran)

## 2026-11-22

- **[Launcher]** Launcher3: Square big folders off the Search pill and frost home folders ([`daccff0`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/daccff000f8e909cd61f7a46fc75ac585fdcb3d7) — Saikiran)
- **[Launcher]** Launcher3: Add batch folder actions to home screen editing ([`5aa4b2c`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/5aa4b2cdfae52e1a309bed77944e0a385fca3bbd) — Ghosuto)
- **[Launcher]** Launcher3: Hide collapsed folder label while folder is open ([`e062d5c`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/e062d5c1574469a55c31ee159516a8adff8aefdc) — Ghosuto)
- **[Launcher]** Launcher3: Remove notification counts from folder previews ([`9575ff4`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/9575ff456cea77eb3e5b60675696c5b81ff668ec) — Ghosuto)
- **[Launcher]** Launcher3: Improve folder animation ([`8f3d1e1`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/8f3d1e141c062bb6c6f7272f1f2ed2e3be7829b3) — Ghosuto)
- **[Launcher]** Launcher3: Restore icon overflow in small folder previews ([`53475fc`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/53475fcb24806713de0e2c8f45aa9b2cee1b6bcd) — Ghosuto)
- **[Launcher]** Launcher3: Add batch editing for home screen apps ([`4ede8fd`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/4ede8fdbc7e57a4773ac2b7be95418466d879dc4) — Ghosuto)
- **[Launcher]** Launcher3: Rework Launcher folder and add super icon style ([`7355309`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/73553096779fc6035d7e7f093bd90fd76cb7855d) — Karan)
- **[Launcher]** Launcher3: Allow set Custom folder thumbnail ([`734fada`](https://github.com/PredatorOS/packages_apps_Launcher3/commit/734fada21dfa0fc68716d1e4005fb34b1d4aa145) — Ghosuto)
- **[Vendor Addons]** UdfpsIcons: Drop the crDroid logo icon ([`9db27cc`](https://github.com/PredatorOS/android_vendor_addons/commit/9db27ccbfd962c1a4526759d758a80b699bc1734) — Saikiran)
- **[TelephonyProvider]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/packages/providers/TelephonyProvider into celerity ([`5898dcf`](https://github.com/PredatorOS/packages_providers_TelephonyProvider/commit/5898dcf02813a32244fb7b144ac3216292b73c5c) — Saikiran)
- **[MediaProvider]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/packages/providers/MediaProvider into celerity ([`b931679`](https://github.com/PredatorOS/packages_providers_MediaProvider/commit/b931679d30a3288ee2ffc53e648cdef614b32b61) — Saikiran)
- **[Bluetooth]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/packages/modules/Bluetooth into celerity ([`d291a18`](https://github.com/PredatorOS/packages_modules_Bluetooth/commit/d291a1859d0edac7dd5a7e6c6919774fce5e2bca) — Saikiran)
- **[hardware nxp nfc]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/hardware/nxp/nfc into celerity ([`ec5342e`](https://github.com/PredatorOS/hardware_nxp_nfc/commit/ec5342ee953dc3fe808d07028561afb7648535cc) — Saikiran)
- **[Telephony]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/frameworks/opt/telephony into celerity ([`9da0340`](https://github.com/PredatorOS/frameworks_opt_telephony/commit/9da03407e530aaa77cef6daba3da3e7a417bfa06) — Saikiran)
- **[commonsys bluetooth]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/vendor/qcom-opensource/bluetooth into celerity ([`9e8eaef`](https://github.com/PredatorOS/vendor_qcom_opensource_commonsys_bluetooth/commit/9e8eaef3f83fb3eb1619e023e55e67c947818c05) — Saikiran)
- **[SEPolicy]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/system/sepolicy into celerity ([`1b71bcf`](https://github.com/PredatorOS/system_sepolicy/commit/1b71bcf187dd30153b2a1e4ec80933a1905f7cf1) — Saikiran)
- **[system fs fs mgr]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/system/fs/fs_mgr into celerity ([`2a74234`](https://github.com/PredatorOS/system_fs_fs_mgr/commit/2a742345b3b8a55a91c170452df9ef7c355f9668) — Saikiran)
- **[System Core]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/system/core into celerity ([`5f91fc5`](https://github.com/PredatorOS/system_core/commit/5f91fc5dbe3e244f61fd09da02be9116bfd5a6dc) — Saikiran)
- **[Telephony]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/packages/services/Telephony into celerity ([`3f2dc5e`](https://github.com/PredatorOS/packages_services_Telephony/commit/3f2dc5e2791ec7571e8c3eab08f66f1c79e05f72) — Saikiran)
- **[Telecomm]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/packages/services/Telecomm into celerity ([`6602e49`](https://github.com/PredatorOS/packages_services_Telecomm/commit/6602e4929bb89e859aad5d70ea4b067f09969758) — Saikiran)
- **[Wifi]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/packages/modules/Wifi into celerity ([`38a432d`](https://github.com/PredatorOS/packages_modules_Wifi/commit/38a432dade9c84ebd2dad7cd6191f615204d46ab) — Saikiran)
- **[Uwb]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/packages/modules/Uwb into celerity ([`e7de7ee`](https://github.com/PredatorOS/packages_modules_Uwb/commit/e7de7eed7e176b9de43fc919c884fc8b16f6dc25) — Saikiran)
- **[Telephony]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/packages/modules/Telephony into celerity ([`241a3d3`](https://github.com/PredatorOS/packages_modules_Telephony/commit/241a3d3ecc8e94f852888c5656c106d9a744bd0d) — Saikiran)
- **[Nfc]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/packages/modules/Nfc into celerity ([`de45e23`](https://github.com/PredatorOS/packages_modules_Nfc/commit/de45e230c1eba6ee555a96bcca830c455d60f0a4) — Saikiran)
- **[Connectivity]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/packages/modules/Connectivity into celerity ([`3600676`](https://github.com/PredatorOS/packages_modules_Connectivity/commit/36006765f64394e6ba9b6853f2f8fb8d62ffe8be) — Saikiran)
- **[Settings]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/packages/apps/Settings into celerity ([`7b77012`](https://github.com/PredatorOS/packages_apps_Settings/commit/7b77012243f166cf5b380c513f956d3b325a3b1a) — Saikiran)
- **[hardware interfaces]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/hardware/interfaces into celerity ([`6af5ce3`](https://github.com/PredatorOS/hardware_interfaces/commit/6af5ce37f694019837960956ec2084771319754d) — Saikiran)
- **[Frameworks Native]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/frameworks/native into celerity ([`ad8b9bc`](https://github.com/PredatorOS/android_frameworks_native/commit/ad8b9bcec9a46df0bd43266eddc1693de93a297d) — Saikiran)
- **[Build System]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/build_repo into celerity ([`3453f5c`](https://github.com/PredatorOS/build_make/commit/3453f5ce4729b3b5638cb03a14d4d3abc59a0bb9) — Saikiran)
- **[Media & Audio]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/frameworks/av into celerity ([`2b72ce5`](https://github.com/PredatorOS/frameworks_av/commit/2b72ce51fca46dedd73e0aac37afe3d8a34001b4) — Saikiran)
- **[external wpa supplicant 8]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/external/wpa_supplicant_8 into celerity ([`0d0f396`](https://github.com/PredatorOS/external_wpa_supplicant_8/commit/0d0f396af86008ecf468436e12a04ee0dbfc4c5b) — Saikiran)
- **[Release Config]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/build/release into celerity ([`a1aa949`](https://github.com/PredatorOS/android_build_release/commit/a1aa9495776b0f3530d048785572a01c6aec571f) — Saikiran)
- **[Bionic]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/bionic into celerity ([`1740a5f`](https://github.com/PredatorOS/bionic/commit/1740a5f1dd7da96e4828cedaa65ec5f4ad729de3) — Saikiran)
- **[art]** Merge tag 'LA.QSSI.17.0.r1-12500-qssi.0' of https://git.codelinaro.org/clo/la/platform/art into celerity ([`1e5e7f9`](https://github.com/PredatorOS/art/commit/1e5e7f9a625d2c92b11a44c7be00ac30362cb666) — Saikiran)

## 2026-11-21

- **[Settings]** Settings: Grey out double tap to wake while a screen-off tap is on ([`3d18b29`](https://github.com/PredatorOS/packages_apps_Settings/commit/3d18b291443851bd3ba5966209eb7f00b90134ba) — Saikiran)
- **[Frameworks Native]** dumpstate: Include the flight recorder logs ([`9524b08`](https://github.com/PredatorOS/android_frameworks_native/commit/9524b08ba8904acc47801d24a9932abd6c41335b) — Saikiran)

## 2026-11-18

- **[Settings]** Settings: Improve Obscura configuration controls ([`90a8d5e`](https://github.com/PredatorOS/packages_apps_Settings/commit/90a8d5e97794156f26f65a2be6c56ffd04257c89) — Saikiran)
- **[Settings]** Settings: Allow Obscura links from Laboratory ([`807069a`](https://github.com/PredatorOS/packages_apps_Settings/commit/807069ac5830ac768efc5e75294709899bee3a4d) — Saikiran)
- **[Settings]** Settings: Remove duplicate Obscura resource entries ([`63ce761`](https://github.com/PredatorOS/packages_apps_Settings/commit/63ce76197cf861aa827ab948ae7f5dd3cf80eb07) — Saikiran)
- **[Settings]** Settings: Harden Obscura saves and move its entry to Laboratory ([`1950140`](https://github.com/PredatorOS/packages_apps_Settings/commit/195014005de1c95e7921eb4c803d4e2b732f11a7) — Saikiran)
- **[Security]** keystore2: Guard attestation compatibility chain handling ([`55ed8cd`](https://github.com/PredatorOS/system_security/commit/55ed8cd323ec3cc1b776ad0411326c42725f6bdf) — Saikiran)
- **[Bionic]** libc: Add tests for file substitution and property hiding ([`f00ddcc`](https://github.com/PredatorOS/bionic/commit/f00ddcc4fe97ae19dceb7ac51d7fea1f7ddd139f) — Saikiran)
- **[Bionic]** libc: Preserve non-partition mount options ([`e1bb148`](https://github.com/PredatorOS/bionic/commit/e1bb148b2047333a5d8c41410a16b62d88992bbf) — Saikiran)
- **[Bionic]** libc: Apply property hiding consistently ([`ccfd10a`](https://github.com/PredatorOS/bionic/commit/ccfd10aa84c1b7c7f11342aed04a92512d74f528) — Saikiran)
- **[Bionic]** libc: Fix native file substitution semantics ([`d3443d2`](https://github.com/PredatorOS/bionic/commit/d3443d28588eaed0c154c05053d8aedb3120d139) — Saikiran)
- **[Frameworks Native]** surfaceflinger: Don't cache content fps when perf HAL is not ready ([`25fe761`](https://github.com/PredatorOS/android_frameworks_native/commit/25fe7610e2363cf5944b70081a2c98e4ccdc67a4) — BOREDDY MAHIDHAR)

## 2026-11-17

- **[Frameworks Native]** renderengine: Use a denser frost for Liquid Glass notification cards ([`b4934f1`](https://github.com/PredatorOS/android_frameworks_native/commit/b4934f1856137ffe86214681c72e896ca442166f) — Saikiran)
- **[Settings]** Settings: Implement Obscura v2 ([`c586bec`](https://github.com/PredatorOS/packages_apps_Settings/commit/c586bec68ea27011439b98fc943f280a747170c6) — kenway214)
- **[Settings]** Settings: Add launch button for hidden apps in Obscura settings ([`e0feb3f`](https://github.com/PredatorOS/packages_apps_Settings/commit/e0feb3ff656510fc31751573ccff088be232e27f) — kenway214)
- **[Frameworks Native]** renderengine: Reshape Dolby Vision layers in client composition ([`c2130cc`](https://github.com/PredatorOS/android_frameworks_native/commit/c2130cc2c9e45b80e668789498e5cf331b8a514a) — Saikiran)
- **[Media & Audio]** codec2: Match the ComponentStore layout of prebuilt vendor services ([`703a626`](https://github.com/PredatorOS/frameworks_av/commit/703a626291a431921cc4e21b64bbbcfd9fda0b0d) — Saikiran)

## 2026-11-15

- **[vendor google pixel]** pixel: Update blobs from grizzly CP4A.261105.040.D1 ([`5dda368`](https://github.com/PredatorOS/android_vendor_google_pixel/commit/5dda36865d4e938dd9874e95499fb4907574931f) — Saikiran)
- **[external jemalloc-new]** Merge tag 'LA.QSSI.17.0.r1-12400-qssi.0' of https://git.codelinaro.org/clo/la/platform/external/jemalloc_new into celerity ([`cc59f26`](https://github.com/PredatorOS/android_external_jemalloc-new/commit/cc59f2607a4207979f62eb5740fa0f0e9c7946d3) — Saikiran)
- **[vendor qcom-opensource usb]** Merge tag 'LA.VENDOR.15.4.0.r1-21400-pakala.0' of https://git.codelinaro.org/clo/la/platform/vendor/qcom-opensource/usb into celerity ([`61f358a`](https://github.com/PredatorOS/android_vendor_qcom-opensource_usb/commit/61f358a69c0e7386b8c18cc366420d13a7f1b61a) — Saikiran)
- **[hardware qcom thermal]** Merge tag 'LA.VENDOR.15.4.0.r1-21400-pakala.0' of https://git.codelinaro.org/clo/la/platform/hardware/qcom/thermal into celerity ([`607518e`](https://github.com/PredatorOS/android_hardware_qcom_thermal/commit/607518ed99469b1f399a7823d58c724ab717082a) — Saikiran)
- **[device qcom sepolicy vndr]** Merge tag 'LA.VENDOR.15.4.0.r1-21400-pakala.0' of https://git.codelinaro.org/clo/la/device/qcom/sepolicy_vndr into celerity ([`5e68ee5`](https://github.com/PredatorOS/device_qcom_sepolicy_vndr/commit/5e68ee556c034e5f4029e86077e0b3651aa0ce59) — Saikiran)
- **[vendor google pixel]** PixelFrameworksOverlay: Drop power button overrides ([`fd0047e`](https://github.com/PredatorOS/android_vendor_google_pixel/commit/fd0047e907bcff3eee791c87c95fe03d2d76342a) — Saikiran)

## 2026-11-14

- **[device qcom common]** telephony: Let devices set their own subsystem restart level ([`499c4e1`](https://github.com/PredatorOS/device_qcom_common/commit/499c4e14306260ecae8b359cba192d0d0cb7178c) — Saikiran)

## 2026-11-13

- **[Media & Audio]** audiopolicy: Report whether the spatializer output is open ([`e30a2a3`](https://github.com/PredatorOS/frameworks_av/commit/e30a2a3b93f0283becca9256e6f4cdbe9543dbca) — Saikiran)
- **[Media & Audio]** CCodec: Let Dolby decoders render when nothing else will ([`4085673`](https://github.com/PredatorOS/frameworks_av/commit/408567345b2e615137fe387ae48ebb0a9b6aec3e) — Saikiran)
- **[Media & Audio]** Fix unbounded recursion in MPEG4Source::parseChunk ([`318c639`](https://github.com/PredatorOS/frameworks_av/commit/318c63913fec731fac2a51915b2ce44bb9ad2018) — Venkatarama Avadhani)
- **[Media & Audio]** Codec2: ensure dummy work has a non-empty worklet ([`ff57bfb`](https://github.com/PredatorOS/frameworks_av/commit/ff57bfb052039a8d2ebf8407fe47d6cb2bf96e0c) — mxl9236)
- **[Media & Audio]** CCodecBufferChannel: avoid API_SAME_INPUT_BUFFER for thumbnail sessions ([`e2165db`](https://github.com/PredatorOS/frameworks_av/commit/e2165db7dfe11bb77c9b1bb447d32ef96a7cf14b) — Suprith)
- **[Media & Audio]** FrameDecoder: Add checks for parameters from format. ([`bef35cb`](https://github.com/PredatorOS/frameworks_av/commit/bef35cb03376afc992240133dad77327f2362437) — Songyue Han)
- **[Media & Audio]** Fix stack buffer overflow in LWOmxNode::getParameter and getConfig ([`bae3e1b`](https://github.com/PredatorOS/frameworks_av/commit/bae3e1bd0b1a13a13ae0eb7bfbc0ee740d2287b5) — Wonsik Kim)
- **[Media & Audio]** Fix heap OOB read in C2SoftApvDec ([`a95ef96`](https://github.com/PredatorOS/frameworks_av/commit/a95ef9633805ae1aa95fb14b941785b4ab40eb1a) — Fyodor Kyslov)
- **[Media & Audio]** MediaCodec: Improve mediacrypto async priorty ([`a5ee8bb`](https://github.com/PredatorOS/frameworks_av/commit/a5ee8bbaa17b7311eecbb3c60996fbb5e53bc70a) — shipeng.sun)
- **[Media & Audio]** media: map the standard profile/level for c2 params config for vp8 codec. ([`9fe0b75`](https://github.com/PredatorOS/frameworks_av/commit/9fe0b754f89b59e9ec5895a21bed4d38e147ee7d) — Rahul Ratneshwar Mandal)
- **[Media & Audio]** Fix heap out-of-bounds write in MatroskaSource::read ([`86496a2`](https://github.com/PredatorOS/frameworks_av/commit/86496a20bd51a5ee8dc0dcfd7324958be31d0cd3) — Venkatarama Avadhani)
- **[Media & Audio]** MediaCodec: restore surface generation after reconnect ([`75f1ada`](https://github.com/PredatorOS/frameworks_av/commit/75f1ada4010f949f63001c1fa2a496d893ea8b19) — johnmart19)

## 2026-11-12

- **[SEPolicy]** Add ro.audio.spatializer_channel_count_param ([`a0fddab`](https://github.com/PredatorOS/system_sepolicy/commit/a0fddabfecfa89d08c60f4ef8ca3940ba73e5c29) — Saikiran)
