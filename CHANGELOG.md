# Changelog

## [18.0.0-SLFork](https://github.com/Slider0007/AI-on-the-edge-device/compare/v17.4.1-SLFork...v18.0.0-SLFork) (2026-12-09)


### ⚠ BREAKING CHANGES

* **version handling:** Streamline version handling ([#422](https://github.com/Slider0007/AI-on-the-edge-device/issues/422))
* **version handling:** Refactor version string handling & visualization ([#420](https://github.com/Slider0007/AI-on-the-edge-device/issues/420))
* **rest api:** Refactor APIs "/log", "/data", "/editflow", "/recognition_details", "/fileserver" (download), "/upload", "/delete" ([#414](https://github.com/Slider0007/AI-on-the-edge-device/issues/414))
* **webui:** Complete rework of WebUI ([#414](https://github.com/Slider0007/AI-on-the-edge-device/issues/414))
* **image alignment:** Remove deprecated alignment algorithm '1CH with similarity check' ([#397](https://github.com/Slider0007/AI-on-the-edge-device/issues/397))
* **config:** Remove legacy config.ini migration path ([#396](https://github.com/Slider0007/AI-on-the-edge-device/issues/396))
* **rest api:** Refactor REST API /ota to align with new OTA handling
* **ota:** Harden OTA update handling ([#390](https://github.com/Slider0007/AI-on-the-edge-device/issues/390))

### Features

* **hardware:** Support board GOOUUU ESP32-S3-CAM (Firmware-compatible with 'freenove-esp32s3-n16r8') ([d154617](https://github.com/Slider0007/AI-on-the-edge-device/commit/d154617370051056167da67747d09565fbe4c3c0))
* **hardware:** Support board NULLLAB ESP32S3-CAM ([#408](https://github.com/Slider0007/AI-on-the-edge-device/issues/408)) ([756e8ef](https://github.com/Slider0007/AI-on-the-edge-device/commit/756e8ef397b94f5505805937d1b99f9787f065ce))
* **power management:** Implement adjustable WiFi power saving modes ([#423](https://github.com/Slider0007/AI-on-the-edge-device/issues/423)) ([43ef1a5](https://github.com/Slider0007/AI-on-the-edge-device/commit/43ef1a5f6f4e97fd32ba80b4607b93361b3759bb))
* **webui:** Complete rework of WebUI ([#414](https://github.com/Slider0007/AI-on-the-edge-device/issues/414)) ([d91f2a8](https://github.com/Slider0007/AI-on-the-edge-device/commit/d91f2a81623f22e9e7fee03f533d194b4ff1a44a))


### Bug Fixes

* **alignment:** Abort cycle when template matching algorithm reported an error state ([#440](https://github.com/Slider0007/AI-on-the-edge-device/issues/440)) ([3fbb3dd](https://github.com/Slider0007/AI-on-the-edge-device/commit/3fbb3dde3e22c4d2be1b9ae849a37d0e8ba53549))
* **alignment:** Add validation for corrupt/malformed alignment marker image ([#379](https://github.com/Slider0007/AI-on-the-edge-device/issues/379)) ([615926c](https://github.com/Slider0007/AI-on-the-edge-device/commit/615926c688c5f43e5fcc6e6da6d5d91ccdb3dc2b))
* **alignment:** compare one channel per pixel in SAD 1CH ([#442](https://github.com/Slider0007/AI-on-the-edge-device/issues/442)) ([a375d59](https://github.com/Slider0007/AI-on-the-edge-device/commit/a375d593d30059690fcb655944806116dbea79fd))
* **config handling:** Fix thread-safety issue using cJSON with PSRAM ([#385](https://github.com/Slider0007/AI-on-the-edge-device/issues/385)) ([dc7df91](https://github.com/Slider0007/AI-on-the-edge-device/commit/dc7df9156cbb21bb993aa985ae02bca2385e3dea))
* **config:** Keep the loaded configuration when its boot rewrite fails ([#433](https://github.com/Slider0007/AI-on-the-edge-device/issues/433)) ([2212dd6](https://github.com/Slider0007/AI-on-the-edge-device/commit/2212dd6308565faadb64a58585d9f7e24972813b))
* **gpio - flashlight:** Fix exception when GPIO handler init has failed ([#400](https://github.com/Slider0007/AI-on-the-edge-device/issues/400)) ([5a03890](https://github.com/Slider0007/AI-on-the-edge-device/commit/5a03890b92be1de8ad5f72fb69ccc9413ab06f46))
* **gpio handler:** Fix sporadic race condition using smartleds during reinit ([#386](https://github.com/Slider0007/AI-on-the-edge-device/issues/386)) ([30099bb](https://github.com/Slider0007/AI-on-the-edge-device/commit/30099bb3717ce83cd713732ee481ad081e39cb43))
* **mqtt:** Re-enable publishing after same-cycle reconnect ([#427](https://github.com/Slider0007/AI-on-the-edge-device/issues/427)) ([fcf0a31](https://github.com/Slider0007/AI-on-the-edge-device/commit/fcf0a311ba53e5410ffc72adbe8594e14d6ab921))
* **mqtt:** Report surpressed publish attempts during cycle as deviation ([#429](https://github.com/Slider0007/AI-on-the-edge-device/issues/429)) ([6def56c](https://github.com/Slider0007/AI-on-the-edge-device/commit/6def56cf5c7ae7239ec8d41cef8b3481d1b004dc))
* **ota:** Harden OTA update handling ([#390](https://github.com/Slider0007/AI-on-the-edge-device/issues/390)) ([2d0c2e3](https://github.com/Slider0007/AI-on-the-edge-device/commit/2d0c2e345c5ccf8bccc2dbc24a2262cc0543bcfe))
* **rest api - config:** Reload configuration on POST request ([#387](https://github.com/Slider0007/AI-on-the-edge-device/issues/387)) ([af81c1d](https://github.com/Slider0007/AI-on-the-edge-device/commit/af81c1d592e9b72036b29307a692a6390d24ec75))
* **status led:** Fix status led forced off functionality ([#415](https://github.com/Slider0007/AI-on-the-edge-device/issues/415)) ([dea68e5](https://github.com/Slider0007/AI-on-the-edge-device/commit/dea68e5da46dae7654350938c6f8548cddfdb59d))
* **unity test:** Fix renamed component dependencies ([#417](https://github.com/Slider0007/AI-on-the-edge-device/issues/417)) ([a5ba004](https://github.com/Slider0007/AI-on-the-edge-device/commit/a5ba004ba1ff487137e1d65d7129bfe3eaabd6ec))
* **webui:** Apply alignment marker configuration only after successful ROI crop ([#438](https://github.com/Slider0007/AI-on-the-edge-device/issues/438)) ([9dfec3f](https://github.com/Slider0007/AI-on-the-edge-device/commit/9dfec3ffad6f2f4e62a899fe4b5d82e177757b62))
* **webui:** Edit_fallbackvalue, new value: Blank invalid or unavailable value prefills ([#436](https://github.com/Slider0007/AI-on-the-edge-device/issues/436)) ([255bf1d](https://github.com/Slider0007/AI-on-the-edge-device/commit/255bf1dfeab00b41b6446d0f1cdaa212271bc36a))
* **webui:** Fix html links within reduced WebUI ([#407](https://github.com/Slider0007/AI-on-the-edge-device/issues/407)) ([67f8ec1](https://github.com/Slider0007/AI-on-the-edge-device/commit/67f8ec14a67c41e3deeff123ec959260b040ddd6))
* **webui:** Keep digit ROIs equidistant within image bounds ([#447](https://github.com/Slider0007/AI-on-the-edge-device/issues/447)) ([bf2d0eb](https://github.com/Slider0007/AI-on-the-edge-device/commit/bf2d0eb24d7d69677eec2140800d28f347799318))


### Refactoring / Style Changes

* **config handling:** Refactor config handling for better maintainability ([#388](https://github.com/Slider0007/AI-on-the-edge-device/issues/388)) ([72620e9](https://github.com/Slider0007/AI-on-the-edge-device/commit/72620e986829656aa6fa2b97a3ed2f31d8b39585))
* **file handling:** Replace c++ stream-based file handling ([#383](https://github.com/Slider0007/AI-on-the-edge-device/issues/383)) ([9f4c161](https://github.com/Slider0007/AI-on-the-edge-device/commit/9f4c1610ec6303fd6cac3b1bb45ce70535e0779c))
* **ota:** Refactor OTA handling ([2d0c2e3](https://github.com/Slider0007/AI-on-the-edge-device/commit/2d0c2e345c5ccf8bccc2dbc24a2262cc0543bcfe))
* **rest api:** Refactor APIs "/log", "/data", "/editflow", "/recognition_details", "/fileserver" (download), "/upload", "/delete" ([#414](https://github.com/Slider0007/AI-on-the-edge-device/issues/414)) ([525e50a](https://github.com/Slider0007/AI-on-the-edge-device/commit/525e50a5094283d48859847cee1be50e9177e98d))
* **rest api:** Refactor REST API /ota to align with new OTA handling ([2d0c2e3](https://github.com/Slider0007/AI-on-the-edge-device/commit/2d0c2e345c5ccf8bccc2dbc24a2262cc0543bcfe))
* **source code:** Cleanup header includes ([#384](https://github.com/Slider0007/AI-on-the-edge-device/issues/384)) ([68880c8](https://github.com/Slider0007/AI-on-the-edge-device/commit/68880c88f269c0d8f889b8e33c849477d455d060))
* **version handling:** Refactor version string handling & visualization ([#420](https://github.com/Slider0007/AI-on-the-edge-device/issues/420)) ([bba9f4d](https://github.com/Slider0007/AI-on-the-edge-device/commit/bba9f4dd917016e4e2c526c945e1c207052593ca))
* **version handling:** Streamline version handling ([#422](https://github.com/Slider0007/AI-on-the-edge-device/issues/422)) ([93c36e5](https://github.com/Slider0007/AI-on-the-edge-device/commit/93c36e5a9724c1fa8b2759bfbe450d8b70803983))


### Other Changes

* **build:** Store local build artifacts into subfolder '.builds' ([#398](https://github.com/Slider0007/AI-on-the-edge-device/issues/398)) ([7a7f568](https://github.com/Slider0007/AI-on-the-edge-device/commit/7a7f5680a91ae67383aca027a61fd6f78f049f0f))
* **config:** Remove legacy config.ini migration path ([#396](https://github.com/Slider0007/AI-on-the-edge-device/issues/396)) ([9dc2855](https://github.com/Slider0007/AI-on-the-edge-device/commit/9dc28557e32829acf743495e2bd4c8cba9c1a2e0))
* **deps:** Update esp-tflite-micro to v1.4.0 ([#395](https://github.com/Slider0007/AI-on-the-edge-device/issues/395)) ([2e2e59c](https://github.com/Slider0007/AI-on-the-edge-device/commit/2e2e59cfb1eac615b1329b6aea4b6b909be35afd))
* **deps:** Update esp32-camera to v2.1.7 ([#393](https://github.com/Slider0007/AI-on-the-edge-device/issues/393)) ([9f0a541](https://github.com/Slider0007/AI-on-the-edge-device/commit/9f0a5412e5fe73f7babaabcc8e387a5b5ec012ff))
* **deps:** Update mdns-service to v1.12.0 ([#394](https://github.com/Slider0007/AI-on-the-edge-device/issues/394)) ([d57ced2](https://github.com/Slider0007/AI-on-the-edge-device/commit/d57ced2678dfe4f16ee27924a223a2a153bec737))
* **flash mode:** Force quad-io flash mode for esp32-s3 boards ([#411](https://github.com/Slider0007/AI-on-the-edge-device/issues/411)) ([d154617](https://github.com/Slider0007/AI-on-the-edge-device/commit/d154617370051056167da67747d09565fbe4c3c0))
* **framework:** Upgrade platformio-espressif32 to 7.1.3 (ESP-IDF 6.1.0) ([#399](https://github.com/Slider0007/AI-on-the-edge-device/issues/399)) ([5f3db1a](https://github.com/Slider0007/AI-on-the-edge-device/commit/5f3db1a0390947437cf9cb9f87ab54be1e1bc730))
* **image alignment:** Remove deprecated alignment algorithm '1CH with similarity check' ([#397](https://github.com/Slider0007/AI-on-the-edge-device/issues/397)) ([411d2c1](https://github.com/Slider0007/AI-on-the-edge-device/commit/411d2c19da8fb103985f3b87d2b2574174011132))
* **source code:** Add clang tools for intellisense, autocompletion and linting ([#389](https://github.com/Slider0007/AI-on-the-edge-device/issues/389)) ([b9dade8](https://github.com/Slider0007/AI-on-the-edge-device/commit/b9dade8e9d5cda0509e8659dee5f250ff599ac27))

## [17.4.1-SLFork](https://github.com/Slider0007/AI-on-the-edge-device/compare/v17.4.0-SLFork...v17.4.1-SLFork) (2026-08-24)

### Installation / Migration Notes

#### A. Initial Installation --> Recommended: **Web Installer**
 - Follow instructions listed on [Web Installer Page](https://slider0007.github.io/AI-on-the-edge-device/)
 - Alternative method: [Manual Installation](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/Installation/DeviceProvisioning/Manual.md)

#### B. Update from previous releases (17.x) --> Recommended: **OTA Update**
- Download board specific firmware package
- Perform OTA update

#### C. Migration from previous major release (16.x) --> Recommended: **OTA Update**
- Download board specific firmware package from GitHub release page
- Perform OTA update (ignore file name mismatch warning)
- Verify migrated device configuration
  - Check migrated configuration briefly (majority of the parameter are migrated)
  - Reconfigure GPIO section (if it was configured before, no automatic migration)
- Update the reference image and alignment marker. **This is mandatory** due to multiple new camera features and adaptations.
- Version 17.x introduces several breaking changes to existing APIs. Manual reconfiguration may therefore be required. Check the API documentation for details.
  - [REST API Overview](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/REST/_OVERVIEW.md), [REST API Migration Notes](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/REST/xxx_migration_notes.md)
  - [MQTT API Overview](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/MQTT/_OVERVIEW.md), [MQTT Migration Notes](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/MQTT/xxx_migration_notes.md)
- Check PR descriptions in `BREAKING CHANGES` section of release v17.0.0-SLFork and/or [documentation](https://github.com/Slider0007/AI-on-the-edge-device/tree/develop/docs) for further information

---

### Bug Fixes

* **config:** Fix camera model assignment ([#373](https://github.com/Slider0007/AI-on-the-edge-device/issues/373)) ([2891314](https://github.com/Slider0007/AI-on-the-edge-device/commit/289131424ecc6da46ff69e9a1be8dbe693b504af))
* **image handling:** Fix thread-safety issues using image handling components ([#341](https://github.com/Slider0007/AI-on-the-edge-device/issues/341)) ([ff67a15](https://github.com/Slider0007/AI-on-the-edge-device/commit/ff67a1554aeb789844d7f651da52c870183e0041))
* **mqtt:** home assistant discovery - add device mac address ([#363](https://github.com/Slider0007/AI-on-the-edge-device/issues/363)) ([1dfe4aa](https://github.com/Slider0007/AI-on-the-edge-device/commit/1dfe4aad04cde032df1e21b6e92f2ddebb0b52e0))
* **post-processing:** checkDigitConsistency - Increase precision to improve accuracy for large readings ([#374](https://github.com/Slider0007/AI-on-the-edge-device/issues/374)) ([150d276](https://github.com/Slider0007/AI-on-the-edge-device/commit/150d276176a7e17492956b064bf394a183c33565))
* **status led:** Fix thread-safety issue for status led ([#362](https://github.com/Slider0007/AI-on-the-edge-device/issues/362)) ([2236185](https://github.com/Slider0007/AI-on-the-edge-device/commit/2236185e34f45cde0e40dafe7d5183c7f74d6db6))


### Other Changes

* **build:** Combined debug artifact for releases ([#360](https://github.com/Slider0007/AI-on-the-edge-device/issues/360)) ([004ad9f](https://github.com/Slider0007/AI-on-the-edge-device/commit/004ad9f06cf77ae13d482317c9b6de00b87566c5))
* **deps:** Bump actions/cache from 4 to 5 ([#339](https://github.com/Slider0007/AI-on-the-edge-device/issues/339)) ([e09c353](https://github.com/Slider0007/AI-on-the-edge-device/commit/e09c353d2fb848d3fecb8017bcfc3c5d3c32bd7b))
* **deps:** Bump actions/cache from 5 to 6 ([#369](https://github.com/Slider0007/AI-on-the-edge-device/issues/369)) ([71797ab](https://github.com/Slider0007/AI-on-the-edge-device/commit/71797ab481518a953b9a7bba4ac4af86a093f964))
* **deps:** Bump actions/checkout from 5 to 6 ([#331](https://github.com/Slider0007/AI-on-the-edge-device/issues/331)) ([60a6687](https://github.com/Slider0007/AI-on-the-edge-device/commit/60a668772c99f836d9c71667544bc8b315d2c725))
* **deps:** Bump actions/checkout from 6 to 7 ([#370](https://github.com/Slider0007/AI-on-the-edge-device/issues/370)) ([9f66fa4](https://github.com/Slider0007/AI-on-the-edge-device/commit/9f66fa459b68105dcf1a2717a64c0759d0e2879f))
* **deps:** Bump actions/download-artifact from 6 to 7 ([#337](https://github.com/Slider0007/AI-on-the-edge-device/issues/337)) ([4068dd1](https://github.com/Slider0007/AI-on-the-edge-device/commit/4068dd1ce2b8a9bac443b310b12c1ac7f995954a))
* **deps:** Bump actions/download-artifact from 7 to 8 ([#348](https://github.com/Slider0007/AI-on-the-edge-device/issues/348)) ([6ce210c](https://github.com/Slider0007/AI-on-the-edge-device/commit/6ce210cd0fb1fa549814c9af687e0cac1c8770e9))
* **deps:** Bump actions/github-script from 8 to 9 ([#356](https://github.com/Slider0007/AI-on-the-edge-device/issues/356)) ([90bccf7](https://github.com/Slider0007/AI-on-the-edge-device/commit/90bccf7c0919adc63beb2b15950f8d9fd7b412e2))
* **deps:** Bump actions/setup-python from 6 to 7 ([#371](https://github.com/Slider0007/AI-on-the-edge-device/issues/371)) ([df5a963](https://github.com/Slider0007/AI-on-the-edge-device/commit/df5a96301cabba1ad6bc541bf673d1bea57e5071))
* **deps:** Bump actions/upload-artifact from 5 to 6 ([#338](https://github.com/Slider0007/AI-on-the-edge-device/issues/338)) ([3e6825c](https://github.com/Slider0007/AI-on-the-edge-device/commit/3e6825cc1d96a336252b488d275f9fdcdc83571f))
* **deps:** Bump actions/upload-artifact from 6 to 7 ([#347](https://github.com/Slider0007/AI-on-the-edge-device/issues/347)) ([6c96911](https://github.com/Slider0007/AI-on-the-edge-device/commit/6c9691121009561e46d49efe20d1bb83b43f0d10))
* **deps:** Bump googleapis/release-please-action from 4 to 5 ([#355](https://github.com/Slider0007/AI-on-the-edge-device/issues/355)) ([90aa64c](https://github.com/Slider0007/AI-on-the-edge-device/commit/90aa64c565c3d666e7b8b9e8408071652ec95441))
* **webui:** Update copyright year ([#352](https://github.com/Slider0007/AI-on-the-edge-device/issues/352)) ([371247c](https://github.com/Slider0007/AI-on-the-edge-device/commit/371247cb7df13a46d750e43b58d03a835ccbacf6))

## [17.4.0-SLFork](https://github.com/Slider0007/AI-on-the-edge-device/compare/v17.3.0-SLFork...v17.4.0-SLFork) (2025-12-01)

### Installation / Migration Notes

#### A. Initial Installation --> Recommended: **Web Installer**
 - Follow instructions listed on [Web Installer Page](https://slider0007.github.io/AI-on-the-edge-device/)
 - Alternative method: [Manual Installation](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/Installation/DeviceProvisioning/Manual.md)

#### B. Update from previous releases (17.x) --> Recommended: **OTA Update**
- Download board specific firmware package
- Perform OTA update

#### C. Migration from previous major release (16.x) --> Recommended: **OTA Update**
- Download board specific firmware package from GitHub release page
- Perform OTA update (ignore file name mismatch warning)
- Verify migrated device configuration
  - Check migrated configuration briefly (majority of the parameter are migrated)
  - Reconfigure GPIO section (if it was configured before, no automatic migration)
- Update the reference image and alignment marker. **This is mandatory** due to multiple new camera features and adaptations.
- Version 17.x introduces several breaking changes to existing APIs. Manual reconfiguration may therefore be required. Check the API documentation for details.
  - [REST API Overview](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/REST/_OVERVIEW.md), [REST API Migration Notes](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/REST/xxx_migration_notes.md)
  - [MQTT API Overview](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/MQTT/_OVERVIEW.md), [MQTT Migration Notes](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/MQTT/xxx_migration_notes.md)
- Check PR descriptions in `BREAKING CHANGES` section of release v17.0.0-SLFork and/or [documentation](https://github.com/Slider0007/AI-on-the-edge-device/tree/develop/docs) for further information


### [Extended Hardware Support](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop?tab=readme-ov-file#supported-hardware)

- Board: ESP32-S3-CAM
- Camera: OV3660

---

### Features

* **hardware:** Support board ESP32-S3-CAM ([#316](https://github.com/Slider0007/AI-on-the-edge-device/issues/316)) ([823d2e2](https://github.com/Slider0007/AI-on-the-edge-device/commit/823d2e240ddac1e6297a6b5ca5b9f02735bc4c62))
* **hardware:** Support camera model OV3660 ([#313](https://github.com/Slider0007/AI-on-the-edge-device/issues/313)) ([ce6ab9e](https://github.com/Slider0007/AI-on-the-edge-device/commit/ce6ab9ef1278c208ac7b485c7d0d9a24639cb413))
* **mqtt:** Implement MQTT reboot command (incl. Home Assistant discovery) ([#306](https://github.com/Slider0007/AI-on-the-edge-device/issues/306)) ([13eabe4](https://github.com/Slider0007/AI-on-the-edge-device/commit/13eabe4e540a462c340ce0e1561104267c74ea6e))


### Bug Fixes

* **camera:** Add more boundary checks for image size parameters ([#313](https://github.com/Slider0007/AI-on-the-edge-device/issues/313)) ([ce6ab9e](https://github.com/Slider0007/AI-on-the-edge-device/commit/ce6ab9ef1278c208ac7b485c7d0d9a24639cb413))
* **camera:** Correct offset usage for OV5640 camera ([#313](https://github.com/Slider0007/AI-on-the-edge-device/issues/313)) ([ce6ab9e](https://github.com/Slider0007/AI-on-the-edge-device/commit/ce6ab9ef1278c208ac7b485c7d0d9a24639cb413))
* **camera:** Disable unsupported camera models to save resources ([#301](https://github.com/Slider0007/AI-on-the-edge-device/issues/301)) ([7850cea](https://github.com/Slider0007/AI-on-the-edge-device/commit/7850ceae117bced6ec4c04ad6373753e6bb0c9fb))
* **flowctrl:** Preserve process error value during cycle reinit ([#318](https://github.com/Slider0007/AI-on-the-edge-device/issues/318)) ([474f57a](https://github.com/Slider0007/AI-on-the-edge-device/commit/474f57abd349c99c6652854ccdb5f3ff68860208))
* **influxdbv2:** Fix typo in config validation handling ([#325](https://github.com/Slider0007/AI-on-the-edge-device/issues/325)) ([09fbe9c](https://github.com/Slider0007/AI-on-the-edge-device/commit/09fbe9ce479b53a1e77853250443e5a8d633a321))
* **mqtt:** Use fixed keepalive interval + improve device availability detection ([#307](https://github.com/Slider0007/AI-on-the-edge-device/issues/307)) ([7945ea1](https://github.com/Slider0007/AI-on-the-edge-device/commit/7945ea1905155fcf0f8a963e7c529d66e327397a))
* **post-processing:** Fix extended resolution (using digits only + decimal shift) ([#327](https://github.com/Slider0007/AI-on-the-edge-device/issues/327)) ([f14c548](https://github.com/Slider0007/AI-on-the-edge-device/commit/f14c548da7b0e447c25f963a8619af2bb43a35a9))


### Refactoring / Style Changes

* **alignment:** Improve logging for alignment failure with detailed guidance ([#320](https://github.com/Slider0007/AI-on-the-edge-device/issues/320)) ([51de21d](https://github.com/Slider0007/AI-on-the-edge-device/commit/51de21da29e932ec61601ffe62f6fe9d447b9872))
* **system:** Log brownout reset as warning to highlight power-supply instability ([#322](https://github.com/Slider0007/AI-on-the-edge-device/issues/322)) ([01c9cb7](https://github.com/Slider0007/AI-on-the-edge-device/commit/01c9cb71653ebc6847f81ea6119090ae548eeeb6))


### Other Changes

* **deps:** Bump actions/download-artifact from 5 to 6 ([#315](https://github.com/Slider0007/AI-on-the-edge-device/issues/315)) ([5df561b](https://github.com/Slider0007/AI-on-the-edge-device/commit/5df561b29970a30943729958bc5202900be556e6))
* **deps:** Bump actions/upload-artifact from 4 to 5 ([#314](https://github.com/Slider0007/AI-on-the-edge-device/issues/314)) ([afa7308](https://github.com/Slider0007/AI-on-the-edge-device/commit/afa73087aa2de91e166b875d28a4c05479e84a85))
* **model:** Update dig-class100 tflite model to v1.82 ([#319](https://github.com/Slider0007/AI-on-the-edge-device/issues/319)) ([96a58cf](https://github.com/Slider0007/AI-on-the-edge-device/commit/96a58cf3d1dc6da9d5ed4ab2d8a912ad233d64f3))


### New Contributors
* @Templeaxebyte made their first contribution in https://github.com/Slider0007/AI-on-the-edge-device/pull/325
* @chrisrowley14 made their first contribution in https://github.com/Slider0007/AI-on-the-edge-device/pull/306


## [17.3.0-SLFork](https://github.com/Slider0007/AI-on-the-edge-device/compare/v17.2.0-SLFork...v17.3.0-SLFork) (2025-10-01)

### Installation / Migration Notes

#### A. Initial Installation --> Recommended: **Web Installer**
 - Follow instructions listed on [Web Installer Page](https://slider0007.github.io/AI-on-the-edge-device/)
 - Alternative method: [Manual Installation](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/Installation/DeviceProvisioning/Manual.md)

#### B. Update from previous releases (17.x) --> Recommended: **OTA Update**
- Download board specific firmware package
- Perform OTA update

#### C. Migration from previous major release (16.x) --> Recommended: **OTA Update**
- Download board specific firmware package from GitHub release page
- Perform OTA update (ignore file name mismatch warning)
- Verify migrated device configuration
  - Check migrated configuration briefly (majority of the parameter are migrated)
  - Reconfigure GPIO section (if it was configured before, no automatic migration)
- Update the reference image and alignment marker. **This is mandatory** due to multiple new camera features and adaptations.
- Version 17.x introduces several breaking changes to existing APIs. Manual reconfiguration may therefore be required. Check the API documentation for details.
  - [REST API Overview](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/REST/_OVERVIEW.md), [REST API Migration Notes](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/REST/xxx_migration_notes.md)
  - [MQTT API Overview](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/MQTT/_OVERVIEW.md), [MQTT Migration Notes](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/MQTT/xxx_migration_notes.md)
- Check PR descriptions in `BREAKING CHANGES` section of release v17.0.0-SLFork and/or [documentation](https://github.com/Slider0007/AI-on-the-edge-device/tree/develop/docs) for further information

---

### Features

* **webui:** Enhanced data graph functionality ([#282](https://github.com/Slider0007/AI-on-the-edge-device/issues/282)) ([9301f3f](https://github.com/Slider0007/AI-on-the-edge-device/commit/9301f3f4cd3735d8e5f62d91a46fd0faf201b714))


### Bug Fixes

* **config:** Set correct config version ([#281](https://github.com/Slider0007/AI-on-the-edge-device/issues/281)) ([f40ff27](https://github.com/Slider0007/AI-on-the-edge-device/commit/f40ff27352a1831050c542e8f9c95fe37313f0cb))
* **file server:** Fix resource leaks ([#278](https://github.com/Slider0007/AI-on-the-edge-device/issues/278)) ([d38be2a](https://github.com/Slider0007/AI-on-the-edge-device/commit/d38be2a385310139346095410421407dfc19b0fd))
* **mqtt:** Fix keep alive not initialized properly ([#276](https://github.com/Slider0007/AI-on-the-edge-device/issues/276)) ([c06d587](https://github.com/Slider0007/AI-on-the-edge-device/commit/c06d5873bbdd585311b77c186bc6697ee8e088ef))
* **tflite:** Improve model verification (model integrity, ops availability) ([#284](https://github.com/Slider0007/AI-on-the-edge-device/issues/284)) ([08dc45c](https://github.com/Slider0007/AI-on-the-edge-device/commit/08dc45cf2eaad641925b109cbfc1eca008e22dd2))
* **version check:** Fix commit hash availability check ([#279](https://github.com/Slider0007/AI-on-the-edge-device/issues/279)) ([9bf1422](https://github.com/Slider0007/AI-on-the-edge-device/commit/9bf1422dd29c6e86476773f3cf6bab161a7a7658))


### Refactoring / Style Changes

* **source code:** Refactor build flags + correct some build warnings ([#294](https://github.com/Slider0007/AI-on-the-edge-device/issues/294)) ([66a7d3e](https://github.com/Slider0007/AI-on-the-edge-device/commit/66a7d3e855046d960cd534755a865c3332b217f6))


### Other Changes

* **build:** Activate dependabot for github actions ([#295](https://github.com/Slider0007/AI-on-the-edge-device/issues/295)) ([f5733a5](https://github.com/Slider0007/AI-on-the-edge-device/commit/f5733a57c982145b96619cc42c17a4734d9ac704))
* **build:** Adjust build pipeline to improve local triggered builds ([#280](https://github.com/Slider0007/AI-on-the-edge-device/issues/280)) ([4a57516](https://github.com/Slider0007/AI-on-the-edge-device/commit/4a5751602ff936339ffa01eebe5ffca8336c6ad6))
* **dependency:** Update esp-tflite-micro to v1.3.4 ([#287](https://github.com/Slider0007/AI-on-the-edge-device/issues/287)) ([3f57122](https://github.com/Slider0007/AI-on-the-edge-device/commit/3f57122cce1bfe594b43f056cb68cbf78b73b055))
* **dependency:** Update esp32-camera to v2.12+ (dfeaa71) ([#288](https://github.com/Slider0007/AI-on-the-edge-device/issues/288)) ([79181d1](https://github.com/Slider0007/AI-on-the-edge-device/commit/79181d141a7b176e7b51222f84e60bf298678de0))
* **dependency:** Update mDNS to 1.8.2 (e9d7350) ([#291](https://github.com/Slider0007/AI-on-the-edge-device/issues/291)) ([e992a82](https://github.com/Slider0007/AI-on-the-edge-device/commit/e992a827915adcce9a21f50dbaf1a8b62425021a))
* **dependency:** Update smartleds to 3.1.5+ (cee7537) ([#289](https://github.com/Slider0007/AI-on-the-edge-device/issues/289)) ([d9b3d50](https://github.com/Slider0007/AI-on-the-edge-device/commit/d9b3d5092fdc845b1d2c539907b15d75cb3a83d2))
* **deps:** Bump actions/checkout from 4 to 5 ([#297](https://github.com/Slider0007/AI-on-the-edge-device/issues/297)) ([ecb8807](https://github.com/Slider0007/AI-on-the-edge-device/commit/ecb8807b86ff2ba00550700806b700b64df72c9e))
* **deps:** Bump actions/download-artifact from 4 to 5 ([#299](https://github.com/Slider0007/AI-on-the-edge-device/issues/299)) ([cbd9c9e](https://github.com/Slider0007/AI-on-the-edge-device/commit/cbd9c9e6da9de3f737f87849b46ca3b09e5b2f14))
* **deps:** Bump actions/github-script from 7 to 8 ([#296](https://github.com/Slider0007/AI-on-the-edge-device/issues/296)) ([fc43fa7](https://github.com/Slider0007/AI-on-the-edge-device/commit/fc43fa74dfe1140d45c63fd3aa17b3d24f50d7a8))
* **deps:** Bump actions/setup-python from 5 to 6 ([#298](https://github.com/Slider0007/AI-on-the-edge-device/issues/298)) ([15762bb](https://github.com/Slider0007/AI-on-the-edge-device/commit/15762bb527420bc3d9d42f91356943e02793e30e))
* **model:** Update ana-class100 tflite model to v2.01 ([#286](https://github.com/Slider0007/AI-on-the-edge-device/issues/286)) ([8eb4e73](https://github.com/Slider0007/AI-on-the-edge-device/commit/8eb4e7317ab2df0e303779f6953a594b95ce95ca))
* **model:** Update ana-cont tflite model to v19.01 ([#286](https://github.com/Slider0007/AI-on-the-edge-device/issues/286)) ([8eb4e73](https://github.com/Slider0007/AI-on-the-edge-device/commit/8eb4e7317ab2df0e303779f6953a594b95ce95ca))

## [17.2.0-SLFork](https://github.com/Slider0007/AI-on-the-edge-device/compare/v17.1.0-SLFork...v17.2.0-SLFork) (2025-08-08)

### Installation / Migration Notes

#### A. Initial Installation --> Recommended: **Web Installer**
 - Follow instructions listed on [Web Installer Page](https://slider0007.github.io/AI-on-the-edge-device/)
 - Alternative method: [Manual Installation](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/Installation/DeviceProvisioning/Manual.md)

#### B. Update from previous releases (17.x) --> Recommended: **OTA Update**
- Download board specific firmware package
- Perform OTA update

#### C. Migration from previous major release (16.x) --> Recommended: **OTA Update**
- Download board specific firmware package from GitHub release page
- Perform OTA update (ignore file name mismatch warning)
- Verify migrated device configuration
  - Check migrated configuration briefly (majority of the parameter are migrated)
  - Reconfigure GPIO section (if it was configured before, no automatic migration)
- Update the reference image and alignment marker. **This is mandatory** due to multiple new camera features and adaptations.
- Version 17.x introduces several breaking changes to existing APIs. Manual reconfiguration may therefore be required. Check the API documentation for details.
  - [REST API Overview](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/REST/_OVERVIEW.md), [REST API Migration Notes](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/REST/xxx_migration_notes.md)
  - [MQTT API Overview](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/MQTT/_OVERVIEW.md), [MQTT Migration Notes](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/MQTT/xxx_migration_notes.md)
- Check PR descriptions in `BREAKING CHANGES` section of release v17.0.0-SLFork and/or [documentation](https://github.com/Slider0007/AI-on-the-edge-device/tree/develop/docs) for further information

### New Supported Hardware

- Board: Waveshare ESP32-S3-ETH (with ethernet interface)

---

### Features

* **hardware:** Support Waveshare ESP32S3-ETH board with ethernet interface ([#274](https://github.com/Slider0007/AI-on-the-edge-device/issues/274)) ([62fd866](https://github.com/Slider0007/AI-on-the-edge-device/commit/62fd8664667a0984fbe3b53ecc7260afa0113767))
* **roi saving:** Configurable digit / analog ROI image saving size ([#267](https://github.com/Slider0007/AI-on-the-edge-device/issues/267)) ([56db3d6](https://github.com/Slider0007/AI-on-the-edge-device/commit/56db3d6bb82be08c90ca3f0a84fe95faca5ea7d1))
* **time:** Add support for manual device time setting ([#275](https://github.com/Slider0007/AI-on-the-edge-device/issues/275)) ([13c8a82](https://github.com/Slider0007/AI-on-the-edge-device/commit/13c8a825d00c87e9f8e9dee2d004e0f27ef7a2e5))
* **webui: backup/restore:** Enhanced config backup / restore functionality ([#262](https://github.com/Slider0007/AI-on-the-edge-device/issues/262)) ([68819e5](https://github.com/Slider0007/AI-on-the-edge-device/commit/68819e5454673d1bb2ea835d962e84f40e5a826e))
* **webui: file server:** Enhanced file server functionality ([#260](https://github.com/Slider0007/AI-on-the-edge-device/issues/260)) ([8973f61](https://github.com/Slider0007/AI-on-the-edge-device/commit/8973f617eefe539457e4d6bb53b6e8f7833c0406))


### Bug Fixes

* **mqtt:** Fix malformed last will status message ([#273](https://github.com/Slider0007/AI-on-the-edge-device/issues/273)) ([7588453](https://github.com/Slider0007/AI-on-the-edge-device/commit/758845357b92d8353d5bfa8545aa8aa321dd4f96))
* **ota:** Fix vulnerability of potential buffer overflow ([e4f1fca](https://github.com/Slider0007/AI-on-the-edge-device/commit/e4f1fca89d57ab2577a33c28ae3fbdc0d6eb6896))
* **sd card info:** Fix 'getSDCardName': Return name with correct length ([#258](https://github.com/Slider0007/AI-on-the-edge-device/issues/258)) ([9db9430](https://github.com/Slider0007/AI-on-the-edge-device/commit/9db9430e1d1cd05ee79d40caf2da2f6393cdad00))
* **time:** Use thread-safe 'localtime' variant ([#265](https://github.com/Slider0007/AI-on-the-edge-device/issues/265)) ([09621c8](https://github.com/Slider0007/AI-on-the-edge-device/commit/09621c831db84b89dfdabec27a35e12d8e8ea066))
* **wlan:** Fix vulnerability of potential buffer overflow ([#264](https://github.com/Slider0007/AI-on-the-edge-device/issues/264)) ([dfdaa53](https://github.com/Slider0007/AI-on-the-edge-device/commit/dfdaa53bd490802df6176039d9e18bd9280551e3))


### Refactoring / Style Changes

* **ota:** Refactor OTA functions ([#266](https://github.com/Slider0007/AI-on-the-edge-device/issues/266)) ([e4f1fca](https://github.com/Slider0007/AI-on-the-edge-device/commit/e4f1fca89d57ab2577a33c28ae3fbdc0d6eb6896))


### Other Changes

* **docs:** Correct spelling errors ([#261](https://github.com/Slider0007/AI-on-the-edge-device/issues/261)) ([b0101a6](https://github.com/Slider0007/AI-on-the-edge-device/commit/b0101a67690270dccfa04e29eb5858de5b2bb524))
* **framework:** Upgrade platformio-espressif32 to 6.11.0 (ESP-IDF 5.4.1) ([#257](https://github.com/Slider0007/AI-on-the-edge-device/issues/257)) ([1f4b12f](https://github.com/Slider0007/AI-on-the-edge-device/commit/1f4b12f251b72a478f925b9055ee7b08d79cef6a))

## [17.1.0-SLFork](https://github.com/Slider0007/AI-on-the-edge-device/compare/v17.0.0-SLFork...v17.1.0-SLFork) (2025-06-09)

### Installation / Migration Notes

#### A. Initial Installation --> Recommended: **Web Installer**
 - Follow instructions listed on [Web Installer Page](https://slider0007.github.io/AI-on-the-edge-device/)
 - Alternative method: [Manual Installation](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/Installation/DeviceProvisioning/Manual.md)

#### B. Update from previous releases (17.x) --> Recommended: **OTA Update**
- Download board specific firmware package
- Perform OTA update
- Verify alignment marker and ROI positions (due to changes of image handling)

#### C. Migration from previous major release (16.x) --> Recommended: **OTA Update**
- Download board specific firmware package from GitHub release page
- Perform OTA update (ignore file name mismatch warning)
- Verify migrated device configuration
  - Check migrated configuration briefly (majority of the parameter are migrated)
  - Reconfigure GPIO section (if it was configured before, no automatic migration)
- Update the reference image and alignment marker. **This is mandatory** due to multiple new camera features and adaptations.
- Version 17.x introduces several breaking changes to existing APIs. Manual reconfiguration may therefore be required. Check the API documentation for details.
  - [REST API Overview](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/REST/_OVERVIEW.md), [REST API Migration Notes](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/REST/xxx_migration_notes.md)
  - [MQTT API Overview](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/MQTT/_OVERVIEW.md), [MQTT Migration Notes](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/MQTT/xxx_migration_notes.md)
- Check PR descriptions in `BREAKING CHANGES` section of release v17.0.0-SLFork and/or [documentation](https://github.com/Slider0007/AI-on-the-edge-device/tree/develop/docs) for further information

### New Supported Hardware

- Board: Freenove (Original) ESP32S3-WROOM-1-N8R8 (8MB Flash / 8MB RAM)

---

### Features

* **hardware:** Support Freenove ESP32S3-WROOM board (N8R8) ([#240](https://github.com/Slider0007/AI-on-the-edge-device/issues/240)) ([5c53353](https://github.com/Slider0007/AI-on-the-edge-device/commit/5c533535aa42117da79b2647d7a85d6764f29e15))
* **image alignment:** Enhanced image quality and performance improvements ([28065cf](https://github.com/Slider0007/AI-on-the-edge-device/commit/28065cf5acea7ae6a300af3207acd88b999ebf74))


### Bug Fixes

* **home assistant discovery:** Add device_class 'duration' to 'uptime' topic ([#249](https://github.com/Slider0007/AI-on-the-edge-device/issues/249)) ([e10e931](https://github.com/Slider0007/AI-on-the-edge-device/commit/e10e931e77c022de94a8459d60496ee9e496383b))
* **post-processing:** Fix parameter plausibility check logs ([#241](https://github.com/Slider0007/AI-on-the-edge-device/issues/241)) ([a50b7b1](https://github.com/Slider0007/AI-on-the-edge-device/commit/a50b7b137bcb702ef62fb6e3dd0b57f6893b59cf))
* **tflite class:** Resolve race condition during resource deallocation ([#247](https://github.com/Slider0007/AI-on-the-edge-device/issues/247)) ([ce49155](https://github.com/Slider0007/AI-on-the-edge-device/commit/ce4915599ee38b8cb80c656a01f2d8ee09c8a23b))


### Refactoring / Style Changes

* **cnn handling:** Refactor classes 'ClassFlowCNNGeneral' and 'CTfLite' ([#243](https://github.com/Slider0007/AI-on-the-edge-device/issues/243)) ([cf5d767](https://github.com/Slider0007/AI-on-the-edge-device/commit/cf5d7674d41162358e3c7fd2ca626c604423dbc4))
* **image alignment:** Refactor image alignment ([28065cf](https://github.com/Slider0007/AI-on-the-edge-device/commit/28065cf5acea7ae6a300af3207acd88b999ebf74))
* **image handling:** Fully renewed image handling and image processing pipeline ([#245](https://github.com/Slider0007/AI-on-the-edge-device/issues/245)) ([28065cf](https://github.com/Slider0007/AI-on-the-edge-device/commit/28065cf5acea7ae6a300af3207acd88b999ebf74))
* **rest api:** Refactor `main` + `img_tmp` handler (server-side) ([#244](https://github.com/Slider0007/AI-on-the-edge-device/issues/244)) ([abe7c63](https://github.com/Slider0007/AI-on-the-edge-device/commit/abe7c63399e2b9a96fe83840e5ad3d190b1c079d))
* **source code:** Improve code consistency (naming, code style) ([#250](https://github.com/Slider0007/AI-on-the-edge-device/issues/250)) ([96d0310](https://github.com/Slider0007/AI-on-the-edge-device/commit/96d03101c18e9b8288fe14cd0ba60105eb00a240))


### Other Changes

* **build:** release-please-action: Disable always-update feature ([#251](https://github.com/Slider0007/AI-on-the-edge-device/issues/251)) ([2482a04](https://github.com/Slider0007/AI-on-the-edge-device/commit/2482a044602d8d47369364451895252ba5220af0))
* **model:** Update dig-class100 tflite model to v1.80 ([#246](https://github.com/Slider0007/AI-on-the-edge-device/issues/246)) ([e953b37](https://github.com/Slider0007/AI-on-the-edge-device/commit/e953b375d79c9dc19abb81d42b79e9b0cbe74833))
* **model:** Update ana-class100 tflite model to v1.80 ([#256](https://github.com/Slider0007/AI-on-the-edge-device/issues/256)) ([2f2f15c](https://github.com/Slider0007/AI-on-the-edge-device/commit/2f2f15ca2e07081ee9c74d15a624685b25d84f07))
* **model:** Update ana-cont tflite model to v17.00 ([2f2f15c](https://github.com/Slider0007/AI-on-the-edge-device/commit/2f2f15ca2e07081ee9c74d15a624685b25d84f07))
* **model:** Update dig-class11 tflite model to v20.00 ([2f2f15c](https://github.com/Slider0007/AI-on-the-edge-device/commit/2f2f15ca2e07081ee9c74d15a624685b25d84f07))
* **model:** Update dig-cont tflite model to v9.00 ([2f2f15c](https://github.com/Slider0007/AI-on-the-edge-device/commit/2f2f15ca2e07081ee9c74d15a624685b25d84f07))
* **roi image logging:** Save roi images with max. jpeg quality ([#255](https://github.com/Slider0007/AI-on-the-edge-device/issues/255)) ([694affd](https://github.com/Slider0007/AI-on-the-edge-device/commit/694affd7d7e9963058a67f7597e5c65fe3f019b8))
* **system info:** Update sd-card manufacturer list ([#248](https://github.com/Slider0007/AI-on-the-edge-device/issues/248)) ([033e912](https://github.com/Slider0007/AI-on-the-edge-device/commit/033e912aa0a786dae9fb85f19eef1cc44311595f))

## [17.0.0-SLFork](https://github.com/Slider0007/AI-on-the-edge-device/compare/v16.2.0-SLFork...v17.0.0-SLFork) (2025-02-27)

### Installation / Migration Notes

#### A. Initial Installation --> Recommended: Web Installer
 - Follow instructions listed on [Web Installer page](https://slider0007.github.io/AI-on-the-edge-device/)
 - Other installation options: Check [Device Provisioning Documentation](https://github.com/Slider0007/AI-on-the-edge-device/tree/develop/docs/Installation/DeviceProvisioning)

#### B. Migration from previous releases (16.x) --> Recommended: OTA Update
- Download board specific firmware package
- Perform OTA update (ignore file name mismatch warning)
- Verify migrated device configuration
  - Check migrated configuration briefly (majority of the parameter are migrated)
  - Reconfigure GPIO section (if it was configured before, no automatic migration)
- Update the reference image and alignment marker. **This is mandatory** due to multiple new camera features and adaptations.
- Version 17.x introduces several breaking changes to existing APIs. Manual reconfiguration may therefore be required. Check the API documentation for details.
  - [REST API Overview](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/REST/_OVERVIEW.md), [REST API Migration Notes](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/REST/xxx_migration_notes.md)
  - [MQTT API Overview](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/MQTT/_OVERVIEW.md), [MQTT Migration Notes](https://github.com/Slider0007/AI-on-the-edge-device/blob/develop/docs/API/MQTT/xxx_migration_notes.md)
- Check `BREAKING CHANGES` section with PR descriptions and/or [documentation](https://github.com/Slider0007/AI-on-the-edge-device/tree/develop/docs) for further information

### New Supported Hardware

- Board: Seeed Studio XIAO ESP32S3-Sense
- Board: Freenove (clone) ESP32S3-WROOM-1-N16R8 (16MB Flash / 8MB RAM)
- Camera: OmniVision OV5640 (without AF support)

---

### ⚠ BREAKING CHANGES

* **home assistant discovery:** Fix inconsistencies (device / state class) ([#229](https://github.com/Slider0007/AI-on-the-edge-device/issues/229))
* **camera control:** Enhance two step digital zoom to a free and more finely adjustable zoom ([#189](https://github.com/Slider0007/AI-on-the-edge-device/issues/189))
* **config-handling:** Complete rework of internal config parameter and sequence data handling ([#165](https://github.com/Slider0007/AI-on-the-edge-device/issues/165))
* **gpio:** Complete rework of GPIO handler & Add additional features for GPIOs ([#154](https://github.com/Slider0007/AI-on-the-edge-device/issues/154))
* **mqtt:** Complete rework of MQTT API & Add new content ([#151](https://github.com/Slider0007/AI-on-the-edge-device/issues/151))
* **rest api:** Complete rework of REST API & WebUI 'info' page ([#85](https://github.com/Slider0007/AI-on-the-edge-device/issues/85))

### Features

* **camera control:** Enhance two step digital zoom to a free and more finely adjustable zoom ([#189](https://github.com/Slider0007/AI-on-the-edge-device/issues/189)) ([7038293](https://github.com/Slider0007/AI-on-the-edge-device/commit/7038293050da068d783257b48b49c9b98f60102e))
* **device provisioning:** Implement Improv Wi-Fi protocol using serial interface (Wi-Fi config via web installer) ([#183](https://github.com/Slider0007/AI-on-the-edge-device/issues/183)) ([c1fa372](https://github.com/Slider0007/AI-on-the-edge-device/commit/c1fa37231037c7eea53d52ac739e54eb2aaa3b87))
* **gpio:** Complete rework of GPIO handler & Add additional features for GPIOs ([#154](https://github.com/Slider0007/AI-on-the-edge-device/issues/154)) ([026c650](https://github.com/Slider0007/AI-on-the-edge-device/commit/026c650e819b6dc5ec83b77cfe1cdb51361ca45f))
* **gpio:** Support pin logic inversion (active high / low) for selected pin modes ([#193](https://github.com/Slider0007/AI-on-the-edge-device/issues/193)) ([932ae19](https://github.com/Slider0007/AI-on-the-edge-device/commit/932ae19be188a9f5ffa68b909dd3b25361ca77d9))
* **hardware:** Add support for board Seeed Studio XIAO ESP32S3 Sense ([#155](https://github.com/Slider0007/AI-on-the-edge-device/issues/155)) ([922ba2f](https://github.com/Slider0007/AI-on-the-edge-device/commit/922ba2fbfe75d2bdbdc8604051435566c587517e))
* **hardware:** Add support for boards based on Freenove ESP32S3-WROOM design (N16R8) ([#164](https://github.com/Slider0007/AI-on-the-edge-device/issues/164)) ([3e88b51](https://github.com/Slider0007/AI-on-the-edge-device/commit/3e88b519ffdc660a49db7dcb60fea2638b2b6862))
* **hardware:** Support camera model OV5640 ([#189](https://github.com/Slider0007/AI-on-the-edge-device/issues/189)) ([7038293](https://github.com/Slider0007/AI-on-the-edge-device/commit/7038293050da068d783257b48b49c9b98f60102e))
* **home assistant discovery:** Add discovery topics for GPIO pins ([#192](https://github.com/Slider0007/AI-on-the-edge-device/issues/192)) ([996f67c](https://github.com/Slider0007/AI-on-the-edge-device/commit/996f67cbf8d90781ac13acdaaa7ad0901b792180))
* **mqtt:** Complete rework of MQTT API & Add new content ([#151](https://github.com/Slider0007/AI-on-the-edge-device/issues/151)) ([48ce862](https://github.com/Slider0007/AI-on-the-edge-device/commit/48ce862f64092d3caaa09ffe67f79ca75a23d538))
* **network:** Support mDNS service for hostname resolution ([#216](https://github.com/Slider0007/AI-on-the-edge-device/issues/216)) ([fc65f83](https://github.com/Slider0007/AI-on-the-edge-device/commit/fc65f83361c23c6fe9ac7998f4e4cb4df50654c9))
* **publish service:** Implement push-based publish service to a webhook ([#181](https://github.com/Slider0007/AI-on-the-edge-device/issues/181)) ([ea52a5c](https://github.com/Slider0007/AI-on-the-edge-device/commit/ea52a5ca3119a18d0bd3b3313b8d99e580a93a13))
* **publish services:** Configurable TLS server certificate verification ([#223](https://github.com/Slider0007/AI-on-the-edge-device/issues/223)) ([1a6b105](https://github.com/Slider0007/AI-on-the-edge-device/commit/1a6b1057fba6238f02af461c26fb22e327d915cc))
* **rest api:** Add basic HTTP authentication for REST API endpoints ([#197](https://github.com/Slider0007/AI-on-the-edge-device/issues/197)) ([232509d](https://github.com/Slider0007/AI-on-the-edge-device/commit/232509d9b137841a88d5e2c81d8fa2aafda4dcf3))
* **rest api:** Complete rework of REST API & WebUI 'info' page ([#85](https://github.com/Slider0007/AI-on-the-edge-device/issues/85)) ([93353bb](https://github.com/Slider0007/AI-on-the-edge-device/commit/93353bb9cc499cf3ffe56790db06b57fa4541f71))
* **rest api:** Prometheus (OpenMetrics) exporter (/metrics) ([#163](https://github.com/Slider0007/AI-on-the-edge-device/issues/163)) ([7f14d89](https://github.com/Slider0007/AI-on-the-edge-device/commit/7f14d89bc013f6db145eac343d90b4b457ae11b3))
* **timesync:** Process start only when time is synced (implement new process state, interlock configurable) ([cfc53b0](https://github.com/Slider0007/AI-on-the-edge-device/commit/cfc53b0b0daf33a19217cf9de5457bbfa84d90e8))
* **webui overview:** Show timestamp of fallback value (tooltip) ([#191](https://github.com/Slider0007/AI-on-the-edge-device/issues/191)) ([8625463](https://github.com/Slider0007/AI-on-the-edge-device/commit/86254638cbb6b3e3732e2a996c59061b3e391ef0))
* **webui:** Add basic HTTP authentication for WebUI ([#197](https://github.com/Slider0007/AI-on-the-edge-device/issues/197)) ([232509d](https://github.com/Slider0007/AI-on-the-edge-device/commit/232509d9b137841a88d5e2c81d8fa2aafda4dcf3))
* **webui:** Implement WLAN network scan functionality ([#194](https://github.com/Slider0007/AI-on-the-edge-device/issues/194)) ([53fd0f5](https://github.com/Slider0007/AI-on-the-edge-device/commit/53fd0f5edb30be634fb85cc17700bddb26ea6fad))
* **webui:** WLAN configuration via web interface ([cfc53b0](https://github.com/Slider0007/AI-on-the-edge-device/commit/cfc53b0b0daf33a19217cf9de5457bbfa84d90e8))
* **wlan:** Implement additional wlan operation modes (access point, disabled) ([#186](https://github.com/Slider0007/AI-on-the-edge-device/issues/186)) ([498d10a](https://github.com/Slider0007/AI-on-the-edge-device/commit/498d10aa26a4434bf43208c3c5d42f544aedbf4a))
### Bug Fixes
* **camera / rest api:** Adapt config restore after temporary changes by REST API + align camera endpoint ([#202](https://github.com/Slider0007/AI-on-the-edge-device/issues/202)) ([b5da741](https://github.com/Slider0007/AI-on-the-edge-device/commit/b5da741508be5a9acb787739aa646cb0e06b531a))
* **camera:** Prevent against concurrent access to camera resource ([#202](https://github.com/Slider0007/AI-on-the-edge-device/issues/202)) ([b5da741](https://github.com/Slider0007/AI-on-the-edge-device/commit/b5da741508be5a9acb787739aa646cb0e06b531a))
* **camera:** Skip first 10 images after camera init ([#201](https://github.com/Slider0007/AI-on-the-edge-device/issues/201)) ([e099b48](https://github.com/Slider0007/AI-on-the-edge-device/commit/e099b480365f7ccc9aef6f0af6f8d33d207b615e))
* **demo mode:** Deinit demo mode when main init is aborted ([#198](https://github.com/Slider0007/AI-on-the-edge-device/issues/198)) ([bbc15a0](https://github.com/Slider0007/AI-on-the-edge-device/commit/bbc15a07a17e9619d314e5cca1fbe3307ac36cd6))
* **home assistant discovery:** Fix inconsistencies (device / state class) ([#229](https://github.com/Slider0007/AI-on-the-edge-device/issues/229)) ([00aacf2](https://github.com/Slider0007/AI-on-the-edge-device/commit/00aacf27fc345d60aeb6d7ade208524f7904e5fd))
* **home assistant discovery:** Set correct device class for 'rate_per_time_unit' ([#182](https://github.com/Slider0007/AI-on-the-edge-device/issues/182)) ([1f68acb](https://github.com/Slider0007/AI-on-the-edge-device/commit/1f68acb09cd14b3dccc57063dfefb7694adb0255))
* **load fallbackvalue:** Avoid conversion exception if string is invalid ([#169](https://github.com/Slider0007/AI-on-the-edge-device/issues/169)) ([7a3219c](https://github.com/Slider0007/AI-on-the-edge-device/commit/7a3219cb97e70ddfca6119596861928249318e4e))
* **logfile:** Prevent against concurrent logfile access ([#204](https://github.com/Slider0007/AI-on-the-edge-device/issues/204)) ([4407fd9](https://github.com/Slider0007/AI-on-the-edge-device/commit/4407fd93582fea7b1bb5a5a3409a5bbe39bfc029))
* **wlan:** Fix IP config output (DHCP) + Enable connection retry ([#156](https://github.com/Slider0007/AI-on-the-edge-device/issues/156)) ([869013d](https://github.com/Slider0007/AI-on-the-edge-device/commit/869013d17041c7e7282e06666e15ff50cacaca9a))
### Refactoring / Style Changes
* **camera:** Refactor camera control and take image class ([#189](https://github.com/Slider0007/AI-on-the-edge-device/issues/189)) ([7038293](https://github.com/Slider0007/AI-on-the-edge-device/commit/7038293050da068d783257b48b49c9b98f60102e))
* **camera:** Refactor camera init + simplify internal parameter handling ([#207](https://github.com/Slider0007/AI-on-the-edge-device/issues/207)) ([89e2d48](https://github.com/Slider0007/AI-on-the-edge-device/commit/89e2d48573d2d3997f407fcca0313446977c98ff))
* **config-handling:** Complete rework of internal config parameter and sequence data handling ([#165](https://github.com/Slider0007/AI-on-the-edge-device/issues/165)) ([cfc53b0](https://github.com/Slider0007/AI-on-the-edge-device/commit/cfc53b0b0daf33a19217cf9de5457bbfa84d90e8))
* **setup wizard:** Streamline setup wizard ([#179](https://github.com/Slider0007/AI-on-the-edge-device/issues/179)) ([6f7bcfd](https://github.com/Slider0007/AI-on-the-edge-device/commit/6f7bcfd72822448b14df7b0c2e6bea9ef30b940d))
* **source code:** Refactor complete source code using clang-format ([#196](https://github.com/Slider0007/AI-on-the-edge-device/issues/196)) ([ab3ddc6](https://github.com/Slider0007/AI-on-the-edge-device/commit/ab3ddc6eea8a77597ba6c2b49db05d05705d2579))
* **source code:** Remove trailing whitespaces ([#158](https://github.com/Slider0007/AI-on-the-edge-device/issues/158)) ([32608ac](https://github.com/Slider0007/AI-on-the-edge-device/commit/32608ac9c0bb151c250da3e7bca97ef7abf3816a))
* **webui:** Merge Digit ROI and Analog ROI page to one page -&gt; Number Sequences ([#172](https://github.com/Slider0007/AI-on-the-edge-device/issues/172)) ([d4ff5c1](https://github.com/Slider0007/AI-on-the-edge-device/commit/d4ff5c1a8557ff3133ccb87066c773ef052fc10b))

### Other Changes
* **build:** Implement ESP web tools for initial device setup ([#178](https://github.com/Slider0007/AI-on-the-edge-device/issues/178)) ([dfb0b7c](https://github.com/Slider0007/AI-on-the-edge-device/commit/dfb0b7c8cf1ac2f0b018c7ed6badbf198c34d78d))
* **build:** Only one firmware package is generated which can be used to handle initial, remote and OTA update ([cfc53b0](https://github.com/Slider0007/AI-on-the-edge-device/commit/cfc53b0b0daf33a19217cf9de5457bbfa84d90e8))
* **build:** Update release-please-action ([#161](https://github.com/Slider0007/AI-on-the-edge-device/issues/161)) ([3dd78b8](https://github.com/Slider0007/AI-on-the-edge-device/commit/3dd78b801ea11421f7ef54c5ef02e462871a667e))
* **camera:** Set default camera clock frequency to 10Mhz ([#231](https://github.com/Slider0007/AI-on-the-edge-device/issues/231)) ([3d5afda](https://github.com/Slider0007/AI-on-the-edge-device/commit/3d5afda06ed842fba7f36a727dee1fa9618724e7))
* **config file:** Add config file version tag ([#153](https://github.com/Slider0007/AI-on-the-edge-device/issues/153)) ([33258c5](https://github.com/Slider0007/AI-on-the-edge-device/commit/33258c5f9a0d2185931ea38afd2480a04d8e6a49))
* **debug:** Implement core dump handling ([#168](https://github.com/Slider0007/AI-on-the-edge-device/issues/168)) ([5b5077c](https://github.com/Slider0007/AI-on-the-edge-device/commit/5b5077c5abc802d73a00576cfa6fc84a3f10864a))
* **dependency:** Update library stb_image.h (2.28 -&gt; 2.30) ([#227](https://github.com/Slider0007/AI-on-the-edge-device/issues/227)) ([2557d44](https://github.com/Slider0007/AI-on-the-edge-device/commit/2557d44faf41fe5d3112cacaabde6984b236f476))
* **documentation:** Fix REST API / parameter description ([#162](https://github.com/Slider0007/AI-on-the-edge-device/issues/162)) ([49f1397](https://github.com/Slider0007/AI-on-the-edge-device/commit/49f1397438b62e61b410614b7faaee41df35460b))
* **framework:** Upgrade platformio to 6.7.0 (ESP-IDF 5.2.1) ([#160](https://github.com/Slider0007/AI-on-the-edge-device/issues/160)) ([49e123e](https://github.com/Slider0007/AI-on-the-edge-device/commit/49e123e2b44d4fe7bec57a417ef3a2a089451f45))
* **framework:** Upgrade platformio-espressif32 to 6.10.0 (ESP-IDF 5.4.0) ([#209](https://github.com/Slider0007/AI-on-the-edge-device/issues/209)) ([5eca272](https://github.com/Slider0007/AI-on-the-edge-device/commit/5eca2722c3f4b9d9323f5f9199319ed9b2eb9d22))
* **influxdb tls + mqtt tls:** Use built-in certification bundle for server verification ([#180](https://github.com/Slider0007/AI-on-the-edge-device/issues/180)) ([cdf84c1](https://github.com/Slider0007/AI-on-the-edge-device/commit/cdf84c14939436662e9136011e633dfa1bb617ad))
* **repo:** Add license to be aligned with jomjol repo + Repo cleanup ([#225](https://github.com/Slider0007/AI-on-the-edge-device/issues/225)) ([eb66442](https://github.com/Slider0007/AI-on-the-edge-device/commit/eb66442c8735c471b11573d471077c6342fcc063))
* **source code:** Add automatic source code formatting ruleset (clang-format) ([#196](https://github.com/Slider0007/AI-on-the-edge-device/issues/196)) ([ab3ddc6](https://github.com/Slider0007/AI-on-the-edge-device/commit/ab3ddc6eea8a77597ba6c2b49db05d05705d2579))
* **submodule:** Update esp-tflite-micro to 07c014e + esp-nn to v1.1.0 (9195e96) ([#175](https://github.com/Slider0007/AI-on-the-edge-device/issues/175)) ([7b6083f](https://github.com/Slider0007/AI-on-the-edge-device/commit/7b6083f848d2553ed0494cfb5519f1b899023bbc))
* **submodule:** Update esp-tflite-micro to v1.3.3 ([#232](https://github.com/Slider0007/AI-on-the-edge-device/issues/232)) ([2460654](https://github.com/Slider0007/AI-on-the-edge-device/commit/246065427eeb9bc9c401c240ecf818a28703f38e))
* **submodule:** Update esp32-camera to v2.0.13 (0054ab7) ([#166](https://github.com/Slider0007/AI-on-the-edge-device/issues/166)) ([2501d3b](https://github.com/Slider0007/AI-on-the-edge-device/commit/2501d3b96dd8d71f926b66a4462ffa7da517033a))
* **submodule:** Update esp32-camera to v2.0.15+ (6a821a8) ([#208](https://github.com/Slider0007/AI-on-the-edge-device/issues/208)) ([18799b2](https://github.com/Slider0007/AI-on-the-edge-device/commit/18799b246445c0b883ba8cfbebdd5fc515ef6797))
* **submodule:** Update smartleds to v3.1.3 ([#167](https://github.com/Slider0007/AI-on-the-edge-device/issues/167)) ([27c1094](https://github.com/Slider0007/AI-on-the-edge-device/commit/27c1094016761a2b338e03a6bda837f578ab4e59))
* **tflite:** Update digit/analog models ([#217](https://github.com/Slider0007/AI-on-the-edge-device/issues/217)) ([2c1cfc5](https://github.com/Slider0007/AI-on-the-edge-device/commit/2c1cfc5b6f44149bf567c3a69d7b25dd378cb965))
* **tflite:** Updated digit/analog models ([#177](https://github.com/Slider0007/AI-on-the-edge-device/issues/177)) ([aceb18a](https://github.com/Slider0007/AI-on-the-edge-device/commit/aceb18a797b6f72d1d8512020cb707ef52d8d66b))
* **wlan:** Force full RF calibration at every boot ([#170](https://github.com/Slider0007/AI-on-the-edge-device/issues/170)) ([70cee70](https://github.com/Slider0007/AI-on-the-edge-device/commit/70cee70fbdf0aed2623a41662c9d4692c826b306))
* **wlan:** Force WLAN bandwidth to 20MHz ([#221](https://github.com/Slider0007/AI-on-the-edge-device/issues/221)) ([187596a](https://github.com/Slider0007/AI-on-the-edge-device/commit/187596afea84b49ee1a9bebfa7ad29d6403575e4))

## [16.2.0-SLFork](https://github.com/Slider0007/AI-on-the-edge-device/compare/v16.1.3-SLFork...v16.2.0-SLFork) (2024-03-11)


### Features

* **camera:** Support additional camera features ([#141](https://github.com/Slider0007/AI-on-the-edge-device/issues/141)) ([96b2d05](https://github.com/Slider0007/AI-on-the-edge-device/commit/96b2d0599e6fdd0b24eea16ab06e6fe33bef423e))


### Bug Fixes

* **process init:** Load fallback value only with valid system time ([#149](https://github.com/Slider0007/AI-on-the-edge-device/issues/149)) ([deca53f](https://github.com/Slider0007/AI-on-the-edge-device/commit/deca53f1a8545efb67bbdc26c2ed6888ef4efc22))


### Refactoring / Style Changes

* **webui:** Refactor reboot to ensure reliable user feedback ([#147](https://github.com/Slider0007/AI-on-the-edge-device/issues/147)) ([f9f6ad6](https://github.com/Slider0007/AI-on-the-edge-device/commit/f9f6ad677001e8a42939ef5b4b99c9dac644943d))


### Other Changes

* **build:** Add action to delete old workflow runs ([#144](https://github.com/Slider0007/AI-on-the-edge-device/issues/144)) ([2abf1f1](https://github.com/Slider0007/AI-on-the-edge-device/commit/2abf1f196204e944192e62c04624aad1bc5787f9))
* **webui:** Include API docs in WebUI ([#143](https://github.com/Slider0007/AI-on-the-edge-device/issues/143)) ([ed7bfd5](https://github.com/Slider0007/AI-on-the-edge-device/commit/ed7bfd5ec7798b8d0718e1d0dd9d9bd973454987))
* **webui:** Optimize web cache control settings ([#145](https://github.com/Slider0007/AI-on-the-edge-device/issues/145)) ([95a6d7e](https://github.com/Slider0007/AI-on-the-edge-device/commit/95a6d7eb636e800a8742f336acd8f7f99abe259d))

## [16.1.3-SLFork](https://github.com/Slider0007/AI-on-the-edge-device/compare/v16.1.2-SLFork...v16.1.3-SLFork) (2024-02-13)


### Bug Fixes

* **mqtt:** Fix Home Assistant topic 'problem' ([#140](https://github.com/Slider0007/AI-on-the-edge-device/issues/140)) ([926acdb](https://github.com/Slider0007/AI-on-the-edge-device/commit/926acdb500c3e688c5d1633da4140091708ca89d))
* **mqtt:** Fix process init failed if MQTT not yet connected ([#139](https://github.com/Slider0007/AI-on-the-edge-device/issues/139)) ([64b63b7](https://github.com/Slider0007/AI-on-the-edge-device/commit/64b63b7892457c9048567613af75ea4646a6741c))


### Other Changes

* **build:** Release tag gets printed twice in log: Remove one ([#137](https://github.com/Slider0007/AI-on-the-edge-device/issues/137)) ([73218c8](https://github.com/Slider0007/AI-on-the-edge-device/commit/73218c8d7207843a9322e8df9f8fa8df5d7e5b61))

## [16.1.2-SLFork](https://github.com/Slider0007/AI-on-the-edge-device/compare/v16.1.1-SLFork...v16.1.2-SLFork) (2024-02-09)


### Bug Fixes

* **flowctrl:** Fix exception accessing getJPG resource ([#121](https://github.com/Slider0007/AI-on-the-edge-device/issues/121)) ([5d114d3](https://github.com/Slider0007/AI-on-the-edge-device/commit/5d114d310279087cbeba7cb03d7549c4de6607e0))
* **gpio:** Fix GPIO handler enable flag ([#134](https://github.com/Slider0007/AI-on-the-edge-device/issues/134)) ([6f4a8f4](https://github.com/Slider0007/AI-on-the-edge-device/commit/6f4a8f4ddc625603c8efc1ddbb4e88d16f199e75))
* **mqtt:** Fix Home Assistant topic 'problem'  ([#130](https://github.com/Slider0007/AI-on-the-edge-device/issues/130)) ([cab4597](https://github.com/Slider0007/AI-on-the-edge-device/commit/cab4597ad7dc299cb76c6dbe38637d2742681c1c))
* **mqtt:** Reset username+password when parameter is disabled ([#122](https://github.com/Slider0007/AI-on-the-edge-device/issues/122)) ([abb0afe](https://github.com/Slider0007/AI-on-the-edge-device/commit/abb0afe699a549ec2d360e2c3875e9f7e28d22fd))
* **webui:** Add missing cycle start state message ([#133](https://github.com/Slider0007/AI-on-the-edge-device/issues/133)) ([f349a2d](https://github.com/Slider0007/AI-on-the-edge-device/commit/f349a2d078cac710a043a0309415899ff358bdf1))


### Refactoring / Style Changes

* **build:** Refactor board type / camera model selection ([#126](https://github.com/Slider0007/AI-on-the-edge-device/issues/126)) ([54f6847](https://github.com/Slider0007/AI-on-the-edge-device/commit/54f6847dd51afeb0ab31ce36ca9513f8628ed5d2))
* Cleanup / rearrange header includes ([#117](https://github.com/Slider0007/AI-on-the-edge-device/issues/117)) ([a45431f](https://github.com/Slider0007/AI-on-the-edge-device/commit/a45431fc84f4e820fa23406819ff3291b7144cac))
* **ota:** Refactor / cleanup OTA functions ([#123](https://github.com/Slider0007/AI-on-the-edge-device/issues/123)) ([c85bd06](https://github.com/Slider0007/AI-on-the-edge-device/commit/c85bd06b08b6c7741a51726654893d4f91254b51))
* **sdcard:** Refactor SD card init ([#125](https://github.com/Slider0007/AI-on-the-edge-device/issues/125)) ([e0e2a4e](https://github.com/Slider0007/AI-on-the-edge-device/commit/e0e2a4e07d0a2c8831442dd99c194a442950272a))
* **webui:** Improve page loading time (async REST API calls) ([#124](https://github.com/Slider0007/AI-on-the-edge-device/issues/124)) ([4c1a1c9](https://github.com/Slider0007/AI-on-the-edge-device/commit/4c1a1c9192572b2e7fb65e48dc51f249661076da))


### Other Changes

* **build:** Include parameter docs into this repo ([#128](https://github.com/Slider0007/AI-on-the-edge-device/issues/128)) ([6fb0b53](https://github.com/Slider0007/AI-on-the-edge-device/commit/6fb0b5308022f411cbc55a637be95a2654a035eb))
* **build:** Refactor / cleanup platformio environments ([#120](https://github.com/Slider0007/AI-on-the-edge-device/issues/120)) ([cd13662](https://github.com/Slider0007/AI-on-the-edge-device/commit/cd13662d8736e06d8b09d474a557e2a686853a3c))
* **build:** Update github actions (node 16 EOL) ([#127](https://github.com/Slider0007/AI-on-the-edge-device/issues/127)) ([263c821](https://github.com/Slider0007/AI-on-the-edge-device/commit/263c82195754d4145f88d97c61b6052f2ac22101))
* **build:** Update release-please-action (node 16 EOL) ([#135](https://github.com/Slider0007/AI-on-the-edge-device/issues/135)) ([9269194](https://github.com/Slider0007/AI-on-the-edge-device/commit/926919407adce5cf7419c82fbb65cddd235d3421))
* **docs:** Add some troubleshooting docs ([#132](https://github.com/Slider0007/AI-on-the-edge-device/issues/132)) ([cfd046e](https://github.com/Slider0007/AI-on-the-edge-device/commit/cfd046ed72c916b0f5f859f1ce949fd175e07940))
* **docs:** Include REST API + MQTT API description into this repo  ([#129](https://github.com/Slider0007/AI-on-the-edge-device/issues/129)) ([d3dc0a3](https://github.com/Slider0007/AI-on-the-edge-device/commit/d3dc0a3c32fa2de7735be339979b0b604b98b4cf))
* **nvs:** Add status LED blink codes for NVS init errors ([#131](https://github.com/Slider0007/AI-on-the-edge-device/issues/131)) ([f455c76](https://github.com/Slider0007/AI-on-the-edge-device/commit/f455c76dda7e7362aa3c83cd2b62d3f63c14d940))

## [16.1.1-SLFork](https://github.com/Slider0007/AI-on-the-edge-device/compare/v16.1.0-SLFork...v16.1.1-SLFork) (2024-01-08)


### Bug Fixes

* **gpio:** Fix init issue & wrong mode comparison ([#115](https://github.com/Slider0007/AI-on-the-edge-device/issues/115)) ([8da5982](https://github.com/Slider0007/AI-on-the-edge-device/commit/8da5982de5566f50355c6ad69dd9d5db83603e89))


### Other Changes

* **unity-test:** Fix compiler issue & code cleanup ([#118](https://github.com/Slider0007/AI-on-the-edge-device/issues/118)) ([9862696](https://github.com/Slider0007/AI-on-the-edge-device/commit/98626966a8973d20fdb3d06c3fd0aa7d8b429f00))

## [16.1.0-SLFork](https://github.com/Slider0007/AI-on-the-edge-device/compare/v16.0.2-SLFork...v16.1.0-SLFork) (2024-01-05)


### Features

* **influxdb1+2:** Implement TLS encryption using certificates ([#105](https://github.com/Slider0007/AI-on-the-edge-device/issues/105)) ([4364427](https://github.com/Slider0007/AI-on-the-edge-device/commit/436442738c0d8b987130edfabd986b14c062ede6))
* Make camera frequency adjustable ([#79](https://github.com/Slider0007/AI-on-the-edge-device/issues/79)) ([47f19c8](https://github.com/Slider0007/AI-on-the-edge-device/commit/47f19c887cdce38ef68872cac0a69baa0be3a599))
* **mqtt:** Implement MQTT TLS encryption using certificates ([#102](https://github.com/Slider0007/AI-on-the-edge-device/issues/102)) ([7d53c1e](https://github.com/Slider0007/AI-on-the-edge-device/commit/7d53c1e5ad9f97aea834545af6cdab18d7de2c4f))
* **webui:** 'Overview'+'Data Graph': Save auto page refresh config persistently ([#113](https://github.com/Slider0007/AI-on-the-edge-device/issues/113)) ([6a36d5a](https://github.com/Slider0007/AI-on-the-edge-device/commit/6a36d5a6e18e14f684763af1bdc1794821a25658))
* **webui:** Automatic ROI naming + ROI/Alignment marker position validation ([#99](https://github.com/Slider0007/AI-on-the-edge-device/issues/99)) ([cd5b979](https://github.com/Slider0007/AI-on-the-edge-device/commit/cd5b979e8c76c3a1abe76bdf68200453285a30cd))


### Bug Fixes

* **alignment marker:** Fix usage of preallocated RAM ([#95](https://github.com/Slider0007/AI-on-the-edge-device/issues/95)) ([5676d59](https://github.com/Slider0007/AI-on-the-edge-device/commit/5676d591dee9c2c53a918f829d2cbc059a25c9e7))
* Fix 'MaxRateType' parameter migration ([#91](https://github.com/Slider0007/AI-on-the-edge-device/issues/91)) ([5926bf8](https://github.com/Slider0007/AI-on-the-edge-device/commit/5926bf890668136f465ad594735942dd77ffc336))
* **influxdb:** Consider DST for UTC time conversion ([#89](https://github.com/Slider0007/AI-on-the-edge-device/issues/89)) ([d1f77ac](https://github.com/Slider0007/AI-on-the-edge-device/commit/d1f77acb540c679132e176bd020f429855ca723c))
* **influxdbv2:** Rename parameter 'database' to 'bucket' ([#100](https://github.com/Slider0007/AI-on-the-edge-device/issues/100)) ([b2f9e11](https://github.com/Slider0007/AI-on-the-edge-device/commit/b2f9e1134f1fe1b8331a055bbeaa1679cf94b64e))
* **parameter migration:** Fix 'MaxRateType' parameter (Handling 'RateOff') ([#97](https://github.com/Slider0007/AI-on-the-edge-device/issues/97)) ([6901c01](https://github.com/Slider0007/AI-on-the-edge-device/commit/6901c0164f5aa793ac7aea78087b1cd011596198))
* **REST API:** Fix misleading REST API send_file error ([#107](https://github.com/Slider0007/AI-on-the-edge-device/issues/107)) ([5112ce4](https://github.com/Slider0007/AI-on-the-edge-device/commit/5112ce487c97c5fc8298aecc5c363f2f350cc848))
* **REST API:** Fix rare exception for log file handling ([#112](https://github.com/Slider0007/AI-on-the-edge-device/issues/112)) ([21e61d1](https://github.com/Slider0007/AI-on-the-edge-device/commit/21e61d136f49cd5230c7cfed773c74857438a45a))
* **webui:** Increase file handling robustness -&gt; handle config.ini update in firmware ([#90](https://github.com/Slider0007/AI-on-the-edge-device/issues/90)) ([c348cb3](https://github.com/Slider0007/AI-on-the-edge-device/commit/c348cb34502462f8cece141a23f9d77954e3942e))
* **webui:** Make REST API calls more robust ([#109](https://github.com/Slider0007/AI-on-the-edge-device/issues/109)) ([2909471](https://github.com/Slider0007/AI-on-the-edge-device/commit/2909471294558a4053bfcf5096e5674fe45a5bbe))
* **wlan.ini:** ChangeRSSIThreshold: Fix logging issue ([#111](https://github.com/Slider0007/AI-on-the-edge-device/issues/111)) ([4c75e4e](https://github.com/Slider0007/AI-on-the-edge-device/commit/4c75e4ec4dad2b4a291698d74283c42d27188d36))
* **wlan:** Fix deletion of array object ([#110](https://github.com/Slider0007/AI-on-the-edge-device/issues/110)) ([2f0934e](https://github.com/Slider0007/AI-on-the-edge-device/commit/2f0934ea6a566228fcc50056ab4eeb25b1f16aeb))


### Refactoring / Style Changes

* **helper:** Move functions to system_info ([#82](https://github.com/Slider0007/AI-on-the-edge-device/issues/82)) ([40f95f8](https://github.com/Slider0007/AI-on-the-edge-device/commit/40f95f8f160f9935f1cc4cf9d31c7c5b3b0af309))
* Relocate setCPUFrequency ([#88](https://github.com/Slider0007/AI-on-the-edge-device/issues/88)) ([d95c677](https://github.com/Slider0007/AI-on-the-edge-device/commit/d95c677ac78ebc4ddaca8e2b30b3cd6a74930807))
* Rename 'round' to 'cycle' ([#84](https://github.com/Slider0007/AI-on-the-edge-device/issues/84)) ([ce61169](https://github.com/Slider0007/AI-on-the-edge-device/commit/ce611697e8f6260ecd1ff68f78f72a14776011a5))
* **REST API:** Relocate REST API functions ([#83](https://github.com/Slider0007/AI-on-the-edge-device/issues/83)) ([285d8d7](https://github.com/Slider0007/AI-on-the-edge-device/commit/285d8d73e9396438ee2a082d387b02b5c53e2a41))
* **webserver:** Adapt/Align some debug log level ([#98](https://github.com/Slider0007/AI-on-the-edge-device/issues/98)) ([7e1ee91](https://github.com/Slider0007/AI-on-the-edge-device/commit/7e1ee91b6e900b00178c9570fb0b3435716a52ce))
* **webui:** Optimized mobile presentation ([#96](https://github.com/Slider0007/AI-on-the-edge-device/issues/96)) ([8cd041b](https://github.com/Slider0007/AI-on-the-edge-device/commit/8cd041b2461997652ce031537abc97a41456db97))
* **webui:** Overlay notification box e.g. after user interaction ([#108](https://github.com/Slider0007/AI-on-the-edge-device/issues/108)) ([0902669](https://github.com/Slider0007/AI-on-the-edge-device/commit/09026696210c1c089303daeacc8bece9c9a3e558))


### Other Changes

* **build:** Create release-please PR as draft ([#87](https://github.com/Slider0007/AI-on-the-edge-device/issues/87)) ([b0e039c](https://github.com/Slider0007/AI-on-the-edge-device/commit/b0e039ce49a72aafe91607dd0c4319b7de273862))
* **build:** Ensure GIT_TAG is never empty ([#86](https://github.com/Slider0007/AI-on-the-edge-device/issues/86)) ([be07db0](https://github.com/Slider0007/AI-on-the-edge-device/commit/be07db066ca28adc38a55d6e5942a31db2521a32))
* **build:** Fix git tag in device log ([#92](https://github.com/Slider0007/AI-on-the-edge-device/issues/92)) ([fb83eb0](https://github.com/Slider0007/AI-on-the-edge-device/commit/fb83eb07ea6442496b44080df6b83186aa4fa60c))
* **build:** Remove folder creation during build ([#93](https://github.com/Slider0007/AI-on-the-edge-device/issues/93)) ([2d3a3ec](https://github.com/Slider0007/AI-on-the-edge-device/commit/2d3a3ec175c067260644cb7779fbdade42861539))
* **dependency:** Update esp-tflite-micro, esp-nn, esp32-camera, stb, miniz ([#94](https://github.com/Slider0007/AI-on-the-edge-device/issues/94)) ([7949c5d](https://github.com/Slider0007/AI-on-the-edge-device/commit/7949c5dbb8555b91ba2af4ccf67743fa9bba6d9e))
* Modify test environment detection ([#101](https://github.com/Slider0007/AI-on-the-edge-device/issues/101)) ([2509ffe](https://github.com/Slider0007/AI-on-the-edge-device/commit/2509ffe10f235d1a38124c28ed1595be0102a597))
* **repo:** Update readme ([#103](https://github.com/Slider0007/AI-on-the-edge-device/issues/103)) ([16697ad](https://github.com/Slider0007/AI-on-the-edge-device/commit/16697adb3273d09814e586d406db900010a313db))
* **tflite:** Updated digit/analog models ([#114](https://github.com/Slider0007/AI-on-the-edge-device/issues/114)) ([9671208](https://github.com/Slider0007/AI-on-the-edge-device/commit/9671208dfa6af7ad6a836595b0b561a51b67a0b8))
* **unity-test:** Fix some test cases ([#104](https://github.com/Slider0007/AI-on-the-edge-device/issues/104)) ([a83348a](https://github.com/Slider0007/AI-on-the-edge-device/commit/a83348a1fd19c092af3c293888c1ed5aa87124f5))
* Update static part of firmware version string ([#80](https://github.com/Slider0007/AI-on-the-edge-device/issues/80)) ([c283977](https://github.com/Slider0007/AI-on-the-edge-device/commit/c283977beb5aab74f8240564d92ded2eeb6365d2))

## [16.0.2-SLFork](https://github.com/Slider0007/AI-on-the-edge-device/compare/v16.0.1-SLFork...v16.0.2-SLFork) (2023-10-18)


### Other Changes

* **build:** Fix build workflow (commit hash) ([#77](https://github.com/Slider0007/AI-on-the-edge-device/issues/77)) ([d7f9991](https://github.com/Slider0007/AI-on-the-edge-device/commit/d7f9991f763c202e63672dcdb6f651d1973bad4a))

## [16.0.1-SLFork](https://github.com/Slider0007/AI-on-the-edge-device/compare/v16.0.0-SLFork...v16.0.1-SLFork) (2023-10-18)


### Other Changes

* **build:** Fix build workflow (correct artifacts & release version string) ([#75](https://github.com/Slider0007/AI-on-the-edge-device/issues/75)) ([e8c8c00](https://github.com/Slider0007/AI-on-the-edge-device/commit/e8c8c00e6bc362e24ece924b51a4b6025f93d9d6))

## [16.0.0-SLFork](https://github.com/Slider0007/AI-on-the-edge-device/compare/v15.1.1...v16.0.0-SLFork) (2023-10-13)

The following changes are implemented on the the base of jomjol's v15.1.1 release.
--> https://github.com/jomjol/AI-on-the-edge-device/tree/2a7f3b33a30985b43a8db123a1f5f6e5f264f486


### ⚠ BREAKING CHANGES

* Changed MQTT topic names
* Renamed REST API /value option: error -> status
* Adapted data log structure (value status only status number)
* Rename of `preValue` name variants to `fallbackValue` in code and WebUI
* Rework result post-processing and publishing (REST, MQTT, InfluxDB)
* Rework ROI CNN result processing and related functions
* Remove legacy REST APIs
* Update REST API handler_value + Refactor WebUI recognition page
* Save prevalue (fallbackvalue) to NVS instead of file
* Fully reworked main flow state machine (new state names)
* Reload configuration without device reboot

### Features

* Add a post process event handler to perform error/debug handling) ([932d538](https://github.com/Slider0007/AI-on-the-edge-device/commit/932d538d7f0aca67268832d379f7cf987b482868))
* Dedicated state names for digit/analog processing (inspired by caco3) ([47b37eb](https://github.com/Slider0007/AI-on-the-edge-device/commit/47b37eb31e52280f158a55bc9ac450cba716a2d6))
* Enhance alignment algo + Add error handling ([de17472](https://github.com/Slider0007/AI-on-the-edge-device/commit/de174727ced04461fcac849a39b4302a0f9ddc8a))
* **fileserver:** Enhanced file deletion routine (cherry picked, implemented by caco3) ([783b7ea](https://github.com/Slider0007/AI-on-the-edge-device/commit/783b7eaba6fcbe7c6cf65419039785cd5a34f975))
* Extend InfluxDBv1 with individual topic names (implemented by jomjol) (#2319)
* Fully reworked main flow state machine (new state names) ([751e42d](https://github.com/Slider0007/AI-on-the-edge-device/commit/751e42d083ddc6089e3c4320d5069ab85e457cd2))
* Implement a camera livestream handler (#2286)
* Keep alignment marker in RAM to reduce SD read cycles ([3f68cc4](https://github.com/Slider0007/AI-on-the-edge-device/commit/3f68cc40f0d6bd2537796701fb9d2f799c68e0c6))
* Keep tflite models file loaded after cycle init ([6a3d1df](https://github.com/Slider0007/AI-on-the-edge-device/commit/6a3d1df0bfac1cb0d222c4c861a503625587256c))
* Move bss segment to SPIRAM -&gt; more free internal RAM ([7c7a63c](https://github.com/Slider0007/AI-on-the-edge-device/commit/7c7a63c9245e0f324628d65677468d836c6ec22a))
* Provide cycle process error -&gt; MQTT / REST API ([fe6231e](https://github.com/Slider0007/AI-on-the-edge-device/commit/fe6231eb9f8bdc67def2af63ddeeb79e61894c48))
* Reload configuration without device reboot ([751e42d](https://github.com/Slider0007/AI-on-the-edge-device/commit/751e42d083ddc6089e3c4320d5069ab85e457cd2))
* Remove legacy REST APIs ([020d9ec](https://github.com/Slider0007/AI-on-the-edge-device/commit/020d9ec32d3cf321e94ff9252cf558e7dd76ec6f))
* Rework result post-processing and publishing (REST, MQTT, InfluxDB) ([d07b86f](https://github.com/Slider0007/AI-on-the-edge-device/commit/d07b86fa76a07b6ee278a3ea0a7bebc2cdaa3c48))
* Rework ROI CNN result processing and related functions ([bd6ab71](https://github.com/Slider0007/AI-on-the-edge-device/commit/bd6ab71113d48b9401b2a82f890391ea555e7a17))
* ROI images not saving to sd card by default to reduce write cycles ([be023b4](https://github.com/Slider0007/AI-on-the-edge-device/commit/be023b47cebbfc04aa1ecd52a1ba9b2ae41d29ed))
* Save prevalue (fallbackvalue) to NVS instead of file ([a39bc52](https://github.com/Slider0007/AI-on-the-edge-device/commit/a39bc5226023ffa79e5c6620b15929665ded5c23))
* Update REST API handler_value + Refactor WebUI recognition page ([020d9ec](https://github.com/Slider0007/AI-on-the-edge-device/commit/020d9ec32d3cf321e94ff9252cf558e7dd76ec6f))
* Set prevalue using MQTT + set prevalue to RAW value (REST+MQTT) (#2252)
* **webui:** Add initial rotate to WebUI config page ([5767e93](https://github.com/Slider0007/AI-on-the-edge-device/commit/5767e93ab77bd92514af135dd39ed208bd869558))
* **webui:** Alignment: Add option to switch off rotation ([da2e900](https://github.com/Slider0007/AI-on-the-edge-device/commit/da2e900670596acde8d7d9b274b21047f1785804))
* **webui:** Allow firmware.bin as valid file name ([932d538](https://github.com/Slider0007/AI-on-the-edge-device/commit/932d538d7f0aca67268832d379f7cf987b482868))
* **webui:** Config page: Remove unnecessary checkboxes ([d93eeb5](https://github.com/Slider0007/AI-on-the-edge-device/commit/d93eeb5ad590fabdd398d9e94ac6314a4c963f52))
* **webui:** Data Graph: Add Raw value + refactor ([d07b86f](https://github.com/Slider0007/AI-on-the-edge-device/commit/d07b86fa76a07b6ee278a3ea0a7bebc2cdaa3c48))
* **webui:** Enhance WebUI using new REST API /process_data and some further changes ([85ceeba](https://github.com/Slider0007/AI-on-the-edge-device/commit/85ceeba408e000f404900fe454e14931e442024b))
* **webui:** Implement auto page refresh function for 'Overview' and 'Data Graph' ([3ab1eda](https://github.com/Slider0007/AI-on-the-edge-device/commit/3ab1eda2ad9ad8a24145a8568357c00fde1e4aea))
* **webui:** Improve handling of missing parameter ([935f930](https://github.com/Slider0007/AI-on-the-edge-device/commit/935f930ee45fb1818dd4ba85419462505f368860))
* **webui:** Overview.html: Rename value status result to valid / invalid ([12aae5f](https://github.com/Slider0007/AI-on-the-edge-device/commit/12aae5f7c845b02f022d7e78b26948d1a04f746d))
* **webui:** Updated WebUI to match new flow states ([751e42d](https://github.com/Slider0007/AI-on-the-edge-device/commit/751e42d083ddc6089e3c4320d5069ab85e457cd2))


### Bug Fixes

* Delete TFLiteClass only when ClassFlowCNN gets deleted ([f4f2d8b](https://github.com/Slider0007/AI-on-the-edge-device/commit/f4f2d8b305ae77a9b2f34c168520180109e479a3))
* Digit no zero crossing issue ([#74](https://github.com/Slider0007/AI-on-the-edge-device/issues/74)) ([9c1a35d](https://github.com/Slider0007/AI-on-the-edge-device/commit/9c1a35da36c6c2168e5135d3f705797c0503143e))
* **fileserver:** avoid sending *two* "last-chunk" sequences ([#2532](https://github.com/Slider0007/AI-on-the-edge-device/issues/2532)) ([#53](https://github.com/Slider0007/AI-on-the-edge-device/issues/53)) ([db467c0](https://github.com/Slider0007/AI-on-the-edge-device/commit/db467c0a034a1e9acbe3d02cb892eec15c4272ba))
* Fix first digit when extended resolution off ([#2466](https://github.com/Slider0007/AI-on-the-edge-device/issues/2466)) ([733e58d](https://github.com/Slider0007/AI-on-the-edge-device/commit/733e58d075fd8d3223e33c5237bb4d0070eee0c2))
* Fix last element missing in digit model drop down (#2282)
* Fix leading NaN (#2310)
* Fix broken sysinfo (implemented by caco3) (#2381)
* **mqtt:** mqtt_handler_set_prevalue: fix memory leak ([0b99624](https://github.com/Slider0007/AI-on-the-edge-device/commit/0b99624d9ecb45269f806fc1242faea194a2bcba))
* Update SmartLeds driver (avoid build warnings) ([b641a92](https://github.com/Slider0007/AI-on-the-edge-device/commit/b641a92d6b52911409cfa9a44db78007eaf272bc))
* **webui:** Analog ROI: Fix wrong multiplier view ([575f504](https://github.com/Slider0007/AI-on-the-edge-device/commit/575f504a0298ab81f864b9632733f29bf1303710))
* **webui:** Aspect ratio for analog ROIs incorrect ([1bb3470](https://github.com/Slider0007/AI-on-the-edge-device/commit/1bb347097055cf428da614588bd115ecd180637b))
* **webui:** Config: Remove unused parameter `ErrorMessage` in code and WebUI ([d07b86f](https://github.com/Slider0007/AI-on-the-edge-device/commit/d07b86fa76a07b6ee278a3ea0a7bebc2cdaa3c48))
* **webui:** Fix missing first entry of logfile + datafile in default viewer ([583a24f](https://github.com/Slider0007/AI-on-the-edge-device/commit/583a24ff3ca4ee81c304f76977861bd8f18b665d))
* **webui:** Remove icon of parameter tooltip admonitions ([7c9a1bf](https://github.com/Slider0007/AI-on-the-edge-device/commit/7c9a1bf4e19637319c865030749b23313ed3fa36))
* **webui:** Remove unused gethost.js ([d4e832b](https://github.com/Slider0007/AI-on-the-edge-device/commit/d4e832b7a12c6ec010bdb01a178c236d6987ca36))
* **webui:** Show info message if no recent log / data entries available ([f22be0c](https://github.com/Slider0007/AI-on-the-edge-device/commit/f22be0ce4d588202eaf8566212fca27fbae2d13f))
* **wifi:** Allow operation with empty WIFI password ([bd07d7a](https://github.com/Slider0007/AI-on-the-edge-device/commit/bd07d7a7e805a192cb9d1ca5cf47ccf335a7e61a))


### Refactor / Style Changes

* Adapted data log structure (value status only status number) ([d07b86f](https://github.com/Slider0007/AI-on-the-edge-device/commit/d07b86fa76a07b6ee278a3ea0a7bebc2cdaa3c48))
* Changed MQTT topic names ([d07b86f](https://github.com/Slider0007/AI-on-the-edge-device/commit/d07b86fa76a07b6ee278a3ea0a7bebc2cdaa3c48))
* Harmonize / update some logs ([7d8d646](https://github.com/Slider0007/AI-on-the-edge-device/commit/7d8d6463911077e5ca1c93e121b1cf8aa3762487))
* Harmonize time usage ([3505044](https://github.com/Slider0007/AI-on-the-edge-device/commit/3505044a8eda8262e2530971aab65c6dd51aaf52))
* **influxdb:** Refactor InfluxDBv1+v2 functions ([4f59958](https://github.com/Slider0007/AI-on-the-edge-device/commit/4f599584701f32b8d5186eb7aab67b8fba6833b7))
* Move function 'PowerResetCamera' to 'ClassControllCamera' ([69fb93b](https://github.com/Slider0007/AI-on-the-edge-device/commit/69fb93b993ff69490bc760b70e8c4e27089da5d9))
* Refactor camera init during boot ([932d538](https://github.com/Slider0007/AI-on-the-edge-device/commit/932d538d7f0aca67268832d379f7cf987b482868))
* Refactor ClassControllCamera ([751e42d](https://github.com/Slider0007/AI-on-the-edge-device/commit/751e42d083ddc6089e3c4320d5069ab85e457cd2))
* Refactor ClassTakeImage ([751e42d](https://github.com/Slider0007/AI-on-the-edge-device/commit/751e42d083ddc6089e3c4320d5069ab85e457cd2))
* Refactor demo mode ([932d538](https://github.com/Slider0007/AI-on-the-edge-device/commit/932d538d7f0aca67268832d379f7cf987b482868))
* Refactor file and folder retention functions ([932d538](https://github.com/Slider0007/AI-on-the-edge-device/commit/932d538d7f0aca67268832d379f7cf987b482868))
* Refactor string usage ([2632887](https://github.com/Slider0007/AI-on-the-edge-device/commit/2632887fb94f84062f23799a99e7b7cfbc05263f))
* Rename of `preValue` name variants to `fallbackValue` in code and WebUI ([d07b86f](https://github.com/Slider0007/AI-on-the-edge-device/commit/d07b86fa76a07b6ee278a3ea0a7bebc2cdaa3c48))
* Renamed REST API /value option: error -&gt; status ([d07b86f](https://github.com/Slider0007/AI-on-the-edge-device/commit/d07b86fa76a07b6ee278a3ea0a7bebc2cdaa3c48))
* Renaming & cleanup of some modules / functions in source code (#2265)
* **sdkconfig:** Adapt structure and headline namings to sdkconfig.esp32cam ([7922855](https://github.com/Slider0007/AI-on-the-edge-device/commit/79228559a38ad9069651cae04117e1aa1181549a))
* **webui:** Adapt some parameter name & visibility (regular / expert) ([597373c](https://github.com/Slider0007/AI-on-the-edge-device/commit/597373ce3a3d4d24510d98546c8ce9a839ecf9b1))
* **webui:** Overview: Show round counter in separate line ([d07b86f](https://github.com/Slider0007/AI-on-the-edge-device/commit/d07b86fa76a07b6ee278a3ea0a7bebc2cdaa3c48))
* **webui:** Parameter tooltips: Update style + support tables ([0f5ca2f](https://github.com/Slider0007/AI-on-the-edge-device/commit/0f5ca2ffccd03c108bf3f26ba7cf6af5be8fa38c))
* **webui:** Show round counter in separate line ([932d538](https://github.com/Slider0007/AI-on-the-edge-device/commit/932d538d7f0aca67268832d379f7cf987b482868))
* **wifi:** Refactor wifi init ([a707db3](https://github.com/Slider0007/AI-on-the-edge-device/commit/a707db35c2e2cd69bfb267a3678d2c0ba5c20ad6))


### Other Changes

* **build:** Add debug files artifact + General update ([0e79a93](https://github.com/Slider0007/AI-on-the-edge-device/commit/0e79a932990b05a828b4aca95cd43d49281c100d))
* **build:** Add platformIO env to local build firmware + parameter tooltips ([f59cd63](https://github.com/Slider0007/AI-on-the-edge-device/commit/f59cd63fa27e23089fae28d8950fa1c7fee1af46))
* **build:** Optimize caching ([027b89e](https://github.com/Slider0007/AI-on-the-edge-device/commit/027b89e0bcc53d3ff85083442bcba9c773af7bf6))
* **build:** Rework build workflow (add release-please action) ([113a7f3](https://github.com/Slider0007/AI-on-the-edge-device/commit/113a7f38abeaa9fb91cf05560671bcac414be303))
* **platformio:** Migration of PlatformIO 5.2.0 to 6.1.0 (resp. ESP IDF from 4.4.2 to 5.0.1) (#2305)
* **platformio:** Update platformIO to 6.3.2 ([7c0b2e5](https://github.com/Slider0007/AI-on-the-edge-device/commit/7c0b2e581d359776fa3cfaaf9f3eda446ec30d95))
* Remove miniz examples ([1ad5f69](https://github.com/Slider0007/AI-on-the-edge-device/commit/1ad5f6930152dcdd95b67e36bb0a98c5883c654e))
* Removed the stb_image files and re-add them as a submodule. (#2223)
* Remove obsolete ClassFlowWriteList (#2264)
* Remove redundant 'getFileSize()' function ([55ac7c1](https://github.com/Slider0007/AI-on-the-edge-device/commit/55ac7c1fb000adcbcb60b0f6baf504a4b2e60e4e))
* Remove webupdater
* **sdcard:** Buffered SD card R/W: Increase buffer from 128 to 512 byte ([4141e4d](https://github.com/Slider0007/AI-on-the-edge-device/commit/4141e4db308e1b0d4cc27b2dd55bcb64c42113c4))
* **sdkconfig:** Disable IPv6 ([7922855](https://github.com/Slider0007/AI-on-the-edge-device/commit/79228559a38ad9069651cae04117e1aa1181549a))
* **submodule:** Update esp-camera v2.04 ([cc9e03b](https://github.com/Slider0007/AI-on-the-edge-device/commit/cc9e03bad42dd49015170f735bb2fa6396d91528))
* **submodule:** Update esp-nn v1.0-rc1 ([cc9e03b](https://github.com/Slider0007/AI-on-the-edge-device/commit/cc9e03bad42dd49015170f735bb2fa6396d91528))
* **submodule:** Update tflite (master, 2023-05-08) ([cc9e03b](https://github.com/Slider0007/AI-on-the-edge-device/commit/cc9e03bad42dd49015170f735bb2fa6396d91528))
* **submodule:** Update TFLite related submodules -&gt; Reduced flash/RAM usage ([e70db93](https://github.com/Slider0007/AI-on-the-edge-device/commit/e70db939e2f787304b59d9009fd6485f3bb93e51))
* **testcases:** Adapt test cases to new naming + add test cases ([194f87c](https://github.com/Slider0007/AI-on-the-edge-device/commit/194f87ce999a170bc51e7d97923ecdf68630f537))
* **tflite:** New dig-class100 model (provided by haverland) ([9cff3e5](https://github.com/Slider0007/AI-on-the-edge-device/commit/9cff3e5bda258ea75f77a613e2b25234dd46f514))
* **tflite:** New digit/analog models (provided by haverland) ([a11e0f6](https://github.com/Slider0007/AI-on-the-edge-device/commit/a11e0f6930dff8debda670792efdf5da15f0b918))
* **tflite:** New tflite models (provided by haverland) ([6dc06bd](https://github.com/Slider0007/AI-on-the-edge-device/commit/6dc06bd4980417e9dee55adaee049397c800ea9a))
* **webui:** Config: Parameter `Use FallbackValue` delcare as expert parameter ([d07b86f](https://github.com/Slider0007/AI-on-the-edge-device/commit/d07b86fa76a07b6ee278a3ea0a7bebc2cdaa3c48))
* **webui:** Update image files for flowstates ([e68789a](https://github.com/Slider0007/AI-on-the-edge-device/commit/e68789af671539c0f68bc6c89a44da3a10781b69))
* **webui:** Update copyright year

## [15.1.1] - 2023-03-23

### Update Procedure

Update Procedure see [online documentation](https://jomjol.github.io/AI-on-the-edge-device-docs/Installation/#update-ota-over-the-air)

### Changes

For a full list of changes see [Full list of changes](https://github.com/jomjol/AI-on-the-edge-device/compare/v15.1.0...v15.1.1)

#### Added

- [#2206](https://github.com/jomjol/AI-on-the-edge-device/pull/2206) Log PSRAM usage
- [#2216](https://github.com/jomjol/AI-on-the-edge-device/pull/2216) Log MQTT connection refused reasons

#### Changed

- n.a.

#### Fixed

-  [#2224](https://github.com/jomjol/AI-on-the-edge-device/pull/2224), [#2213](https://github.com/jomjol/AI-on-the-edge-device/pull/2213) Reverted some of the PSRAM usage changes due to negative sideffects 
-  [#2203](https://github.com/jomjol/AI-on-the-edge-device/issues/2203) Correct API for pure InfluxDB v1
-  [#2180](https://github.com/jomjol/AI-on-the-edge-device/pull/2180) Fixed links in Parameter Documentation
-  Various minor fixes

#### Removed

-   n.a.

## [15.1.0] - 2023-03-12

### Update Procedure

Update Procedure see [online documentation](https://jomjol.github.io/AI-on-the-edge-device-docs/Installation/#update-ota-over-the-air)

:bangbang: Afterwards you should force-reload the Web Interface (usually Ctrl-F5 will do it)!

:bangbang: Afterwards you should check your configuration for errors!

### Changes

For a full list of changes see [Full list of changes](https://github.com/jomjol/AI-on-the-edge-device/compare/v15.0.3...v15.1.0)

#### Added
- The Configuration page has now tooltips with enhanced documentation
- MQTT:
    - Added `GJ` (`gigajoule`) as an energy meter unit
    - Removed State Class and unit from `raw` topic
    - Various Improvements (Only send Homeassistant Discovery the first time we connect, ...) (https://github.com/jomjol/AI-on-the-edge-device/pull/2091
- Added Expert Parameter to change CPU Clock from `160` to `240 Mhz`
- SD card basic read/write check and a folder/file presence check at boot to indicate SD card issues or missing folders / files ([#2085](https://github.com/jomjol/AI-on-the-edge-device/pull/2085))
- Simplified "WIFI roaming" by client triggered channel scan (AP switching at low RSSI) -> using expert parameter "RSSIThreshold" ([#2120](https://github.com/jomjol/AI-on-the-edge-device/pull/2120))
- Log WLAN disconnect reason codes (see [WLAN disconnect reasons](https://jomjol.github.io/AI-on-the-edge-device-docs/WLAN-disconnect-reason))
- Support of InfluxDB v2 ([#2004](https://github.com/jomjol/AI-on-the-edge-device/pull/2004))


#### Changed
- Updated models (tflite files), removed old versions (https://github.com/jomjol/AI-on-the-edge-device/pull/2089, https://github.com/jomjol/AI-on-the-edge-device/pull/2133)
  :bangbang: **Attention:** Update your configuration!
    -   Hybrid CNN network to `dig-cont_0611_s3` 
    -   Analog CNN network to `ana-cont-11.0.5` and `ana-clas100-1.5.7`
    -   Digital CNN network to `dig-class100-1.6.0`
-   Various Web interface Improvements/Enhancements:
    - Restructured Menu (Needs cache clearing to be applied)
    - Enhanced `Previous Value` page
    - Improved/faster Graph page
    - Various minor improvements
    - ROI config pages improvements
    - Improved Backup Functionality
- Added log file logs for Firmware Update
- Improved memory management (moved various stuff to external PSRAM, https://github.com/jomjol/AI-on-the-edge-device/pull/2117)
- Camera driver update: Support of contrast and saturation ([#2048](https://github.com/jomjol/AI-on-the-edge-device/pull/2048))   
  :bangbang:  **Attention**: This could have impact to old configurations. Please check your configuration and potentially adapt parametrization, if detection is negativly affected.
- Improved error handling and provide more verbose output in error cases during boot phase ([#2020](https://github.com/jomjol/AI-on-the-edge-device/pull/2020))
- Red board LED is indicating more different errors and states (see [Status LED Blink Codes](https://jomjol.github.io/AI-on-the-edge-device-docs/StatusLED-BlinkCodes))
- Logfile: Print start indication block after time is synced to indicate start in logfile after a cold boot
- `Image Quality Index`: Limit lower input range to 8 to avoid system instabilities

#### Fixed
- Various minor fixes
- Added State Class "measurement" to rate_per_time_unit
- GPIO: Avoid MQTT publishing to empty topic when "MQTT enable" flag is not set
- Fix timezone config parser
- Remote Setup truncated long passwords (https://github.com/jomjol/AI-on-the-edge-device/issues/2167)
-  Problem with timestamp in InfluxDB interface

#### Removed
-   n.a.


## [15.0.3] - 2023-02-28

**Name: Parameter Migration**

### Update Procedure

Update Procedure see [online documentation](https://jomjol.github.io/AI-on-the-edge-device-docs/Installation/#update-ota-over-the-air)

:bangbang: Afterwards you should force-reload the Web Interface (usually Ctrl-F5 will do it).

### Changes

This release only migrates some parameters, see #2023 for details and a list of all parameter changes.
The parameter migration happens automatically on the next startup. No user interaction is required.
A backup of the config is stored on the SD-card as `config.bak`.

Beside of the parameter change and the bugfix listed below, no changes are contained in this release!

If you want to revert back to `v14` or earlier, you will have to revert the migration changes in `config.ini` manually!

#### Added

-   n.a.

#### Changed

-   [#2023](https://github.com/jomjol/AI-on-the-edge-device/pull/2023) Migrated Parameters
-   Removed old `Topic` parameter, it is not used anymore

#### Fixed

-   [#2036](https://github.com/jomjol/AI-on-the-edge-device/issues/2036) Fix wrong url-encoding
-   **NEW v15.0.2:**  [#1933](https://github.com/jomjol/AI-on-the-edge-device/issues/1933) Bugfix InfluxDB Timestamp
-   **NEW v15.0.3:**  Re-added lost dropdownbox filling for Postprocessing Individual Parameters

#### Removed

-   n.a.


## [14.0.3] -2023-02-05

**Name: Stabilization and Improved User Experience**

Thanks to over 80 Pull Requests from 6 contributors, we can anounce another great release with many many improvements and new features:

### Update Procedure

Update Procedure see [online documentation](https://jomjol.github.io/AI-on-the-edge-device-docs/Installation/#update-ota-over-the-air)

### Changes

For a full list of changes see [Full list of changes](https://github.com/jomjol/AI-on-the-edge-device/compare/v13.0.8...v14.0.0)

#### Added

-   [1877](https://github.com/jomjol/AI-on-the-edge-device/pull/1877) Show WIFI signal text labels / Log RSSI value to logfile
-   [1671](https://github.com/jomjol/AI-on-the-edge-device/pull/1671) Added experimental support for WLAN 802.11k und 802.11v (Mesh-Support)
-   Web UI caching of static files
-   Added various debug tools
-   [1798](https://github.com/jomjol/AI-on-the-edge-device/pull/1798) Add error handling for memory intensive tasks
-   [1784](https://github.com/jomjol/AI-on-the-edge-device/pull/1784) Add option to disable brownout detector
-   Added full web browser based installation mode (including initial setup of SD-card) - see [WebInstaller](https://jomjol.github.io/AI-on-the-edge-device/index.html)
-   Added [Demo Mode](https://jomjol.github.io/AI-on-the-edge-device-docs/Demo-Mode)
-   [1648](https://github.com/jomjol/AI-on-the-edge-device/pull/1648) Added trigger to start a flow by [REST](https://jomjol.github.io/AI-on-the-edge-device-docs/REST-API) API or [MQTT](https://jomjol.github.io/AI-on-the-edge-device-docs/MQTT-API/)
-   Show special images during steps `Initializing` and `Take Image` as the current camera image might be incomplete or outdated

#### Changed

-   Migrated documentation (Wiki) to <https://jomjol.github.io/AI-on-the-edge-device-docs>. Please help us to make it even better.
-   New OTA Update page with progress indication
-   Various memory optimizations
-   Cleanup code/Web UI
-   Updated models
-   [1809](https://github.com/jomjol/AI-on-the-edge-device/pull/1809) Store preprocessed image with ROI to RAM
-   Better log messages on some errors/issues
-   [1742](https://github.com/jomjol/AI-on-the-edge-device/pull/1742) Replace alert boxes with overlay info boxes
-   Improve log message when web UI is installed incomplete
-   [1676](https://github.com/jomjol/AI-on-the-edge-device/pull/1676) Improve NTP handling
-   HTML: improved user informations (info boxes, error hints, ...)
-   [1904](https://github.com/jomjol/AI-on-the-edge-device/pull/1904) Removed newlines in JSON and replaced all whitespaces where there was more than one

#### Fixed

-   Fixed many many things
-   [1509](https://github.com/jomjol/AI-on-the-edge-device/pull/1509) Protect `wifi.ini` from beeing deleted.
-   [1530](https://github.com/jomjol/AI-on-the-edge-device/pull/1530) Homeassistant `Problem Sensor`
-   [1518](https://github.com/jomjol/AI-on-the-edge-device/pull/1518) JSON Strings
-   [1817](https://github.com/jomjol/AI-on-the-edge-device/pull/1817) DataGraph: datafiles sorted -> newest on top

#### Removed

-   n.a.

## [13.0.8] - 2022-12-19

**Name: Home Assistant MQTT Discovery Support**

### Update Procedure see [online documentation](https://jomjol.github.io/AI-on-the-edge-device-docs/Installation/#update-ota-over-the-air)

### Added

-   Implementation of [Home Assistant MQTT Discovery](https://www.home-assistant.io/integrations/mqtt/#mqtt-discovery)
-   Improved ROIs configuration: locked ROI geometry, equidistant delta x
-   Improved OTA Update mechanism (only working after installation for next update)
-   Added data logging in `/log/data` - One day per file and each measurement is on one line
    -   Format: csv - comma separated
    -   Content: `time`, `name-of-number`, `raw-value`, `return-value`, `pre-value`, `change-rate`, `change-absolute`, `error-text`, `cnn-digital`, `cnn-analog`
-   Show graph of values direct in the user interface (thanks to [@rdmueller](https://github.com/rdmueller))

    -   Using new data logging (see above)
    -   Possibility to choose different values and switch between different numbers (if present)

    Note: You need to activate data logging for this feature to work, see above!
-   PreValue is now contained in `/json` ([#1154](https://github.com/jomjol/AI-on-the-edge-device/issues/1154))
-   SD card info into the `System>Info` menu (thanks to [@Slider007](https://github.com/Slider0007))
-   Version check (Firmware vs. Web UI)
-   Various minor new features

### Changed

-   Updated tflite (`dig-cont_0600_s3.tflite`)
-   Updated OTA functionality (more robust, but not fully bullet prove yet)
-   Updated Espressif library to `espressif32@v5.2.0`
-   [#1176](https://github.com/jomjol/AI-on-the-edge-device/discussions/1176) accept minor negative values (-0.2) if extended resolution is enabled
-   [#1143](https://github.com/jomjol/AI-on-the-edge-device/issues/1143) added config parameter `AnalogDigitalTransitionStart`. It can setup very early and very late digit transition starts.
-   New version of `dig-class100` (v1.4.0): added images of heliowatt powermeter 
-   NEW v13.0.2: Update Tool "Logfile downloader and combiner" to handle the new csv file format.
-   NEW v13.0.2: MQTT: Added MQTT topic `status` (Digitalization Status), Timezone to MQTT topic `timestamp`.#
-   NEW v13.0.2: Logging: Disable heap logs by default, cleanup
-   NEW v13.0.7:
    -   log NTP server name
    -   Improved log messages
    -   Various preparations for next release
-   **NEW v13.0.8**: 
    -   Continue booting on PSRAM issues, Web UI will show an error
    -   Updated models
    -   Various UI enhancements
    -   Various internal improvements
    -   Show uptime in log
    -   Show uptime and round on overview page

### Fixed

-   [#1116](https://github.com/jomjol/AI-on-the-edge-device/issues/1116) precision problem at setting prevalue
-   [#1119](https://github.com/jomjol/AI-on-the-edge-device/issues/1119) renamed `firmware.bin` not working in OTA
-   [#1143](https://github.com/jomjol/AI-on-the-edge-device/issues/1143) changed postprocess for `analog->digit` (lowest digit processing)
-   [#1280](https://github.com/jomjol/AI-on-the-edge-device/issues/1280) check ROIs name for unsupported characters
-   [#983](https://github.com/jomjol/AI-on-the-edge-device/issues/983) old log files did not get deleted 
-   Failed NTP time sync during startup gets now retried every round if needed
-   Whitespaces and `=` in MQTT and InfluxDB passwords
-   Various minor fixes and improvements
-   NEW v13.0.2: Corrected Version comparison between firmware and Web UI.
-   NEW v13.0.3: Re-updated build environment to v5.2.0 (from accidental downgrad to v4.4.0)
-   NEW v13.0.4: Fix for reboot in case of MQTT not used
-   NEW v13.0.5: No reboot in case of missing NTP-connection
-   NEW v13.0.7:
    -   Prevent autoreboot on cam framebuffer init error
    -   Properly protect `wlan.ini` against deletion
    -   Fixed various MQTT topic content issues
    -   Fix Digit detected as 10 (<https://github.com/jomjol/AI-on-the-edge-device/pull/1525>)
    -   Fix frozen time in datafile on error
    -   Various minor fixes
-   **NEW v13.0.8**: 
    -   Fix Rate Problem ([#1578](https://github.com/jomjol/AI-on-the-edge-device/issues/1578), [#1572](https://github.com/jomjol/AI-on-the-edge-device/issues/1572))
    -   Stabilized MQTT
    -   Fixed redundant calls in OTA
    -   Block REST API calls till resource is ready
    -   Fixed number renaming ([#1635](https://github.com/jomjol/AI-on-the-edge-device/issues/1635))

### Removed

-   n.a.

## [12.0.1] 2022-09-29

Name: Improve **u**ser e**x**perience 

:bangbang: The release breaks a few things in ota update :bangbang:

**Make sure to read the instructions below carfully!**.

1.  Backup your configuration (use the `System > Backup/Restore` page)!
2.  You should update to `11.3.1` before you update to this release. All other migrations are not tested. 
    Rolling newer than `11.3.1` can also be used, but no guaranty.
3.  Upload and update the `firmware.bin` file from this release. **but do not reboot**
4.  Upload the `html-from-11.3.1.zip` in html upload and update the web interface.
5.  Now you can reboot.

If anything breaks you can try to
1\. Call `http://<IP>/ota?task=update&file=firmware.bin` resp. `http://<IP>/ota?task=update&file=html.zip` if the upload successed but the extraction failed.
1\. Use the initial_esp32_setup.zip ( <https://github.com/jomjol/AI-on-the-edge-device/wiki/Installation> ) as alternative.

### Added

-   Automatic release creation
-   Newest firmware of rolling branch now automatically build and provided in [Github Actions Output](https://github.com/jomjol/AI-on-the-edge-device/actions) (developers only)
-   [#1068](https://github.com/jomjol/AI-on-the-edge-device/issues/1068) New update mechanism: 
    -   Handling of all files (`zip`, `tfl`, `tflite`, `bin`) within in one common update interface
    -   Using the `update.zip` from the [Release page](https://github.com/jomjol/AI-on-the-edge-device/releases)
    -   Status (`upload`, `processing`, ...) displayed on Web Interface
    -   Automatical detection and suggestion for reboot where needed (Web Interface uupdates only need a page refresh)
    -   :bangbang: Best for OTA use Firefox. Chrome works with warnings. Safari stuck in upload.

### Changed

-   Integrated version info better shown on the Info page and in the log
-   Updated menu
-   Update used libraries (`tflite`, `esp32-cam`, `esp-nn`, as of 20220924) 

### Fixed

-   [#1092](https://github.com/jomjol/AI-on-the-edge-device/issues/1092) censor passwords in log outputs 
-   [#1029](https://github.com/jomjol/AI-on-the-edge-device/issues/1029) wrong change of `checkDigitConsistency` now working like releases before `11.3.1` 
-   Spelling corrections (**[cristianmitran](https://github.com/cristianmitran)**) 

### Removed

-   Remove the folder `/firmware` from GitHub repository. 
    If you want to get the latest `firmware.bin` and `html.zip` files, please download from the automated [build action](https://github.com/jomjol/AI-on-the-edge-device/actions) or [release page](https://github.com/jomjol/AI-on-the-edge-device/releases)

## [11.3.1](https://github.com/jomjol/AI-on-the-edge-device/releases/tag/v11.3.1), 2022-09-17

Intermediate Digits

-   **ATTENTION**: 

    -   first update the `firmware.bin` and ensure that the new version is running

    -   Only afterwards update the `html.zip`

    -   Otherwise the downwards compatibility of the new counter clockwise feature is not given and you end in a reboot loop, that needs manual flashing!


-   **NEW v11.3.1**: corrected corrupted asset `firmware.bin`
-   Increased precision (more than 6-7 digits)
-   Implements Counter Clockwise Analog Pointers
-   Improved post processing algorithm
-   Debugging: intensive use of testcases
-   MQTT: improved handling, extended logging, automated reconnect
-   HTML: Backup Option for Configuration
-   HTML: Improved Reboot
-   HTML: Update WebUI (Reboot, Infos, CPU Temp, RSSI)
-   This version is largely also based on the work of **[caco3](https://github.com/caco3)**,  **[adellafave](https://github.com/adellafave)**,  **[haverland](https://github.com/haverland)**,  **[stefanbode](https://github.com/stefanbode)**, **[PLCHome](https://github.com/PLCHome)**

## [11.2.0](https://github.com/jomjol/AI-on-the-edge-device/releases/tag/v11.2.0), 2022-08-28

Intermediate Digits

-   Updated Tensorflow / TFlite to newest tflite (version as of 2022-07-27)

-   Updated analog neural network file (`ana-cont_11.3.0_s2.tflite` - default, `ana-class100_0120_s1_q.tflite`)

-   Updated digital neural network file (`dig-cont_0570_s3.tflite` - default, `dig-class100_0120_s2_q.tflite`)

-   Added automated filtering of tflite-file in the graphical configuration (thanks to @**[caco3](https://github.com/caco3)**)

-   Updated consistency algorithm & test cases

-   HTML: added favicon and system name, Improved reboot dialog  (thanks to @**[caco3](https://github.com/caco3)**)

## [11.1.1](https://github.com/jomjol/AI-on-the-edge-device/releases/tag/v11.1.1), 2022-08-22

Intermediate Digits

-   New and improved consistency check (especially with analog and digital counters mixed)
-   Bug Fix: digital counter algorithm

## [11.0.1](https://github.com/jomjol/AI-on-the-edge-device/releases/tag/v11.0.1), 2022-08-18

Intermediate Digits

-   **NEW v11.0.1**: Bug Fix InfluxDB configuration (only update of html.zip necessary)

-   Implementation of new CNN types to detect intermediate values of digits with rolling numbers

    -   By default the old algo (0, 1, ..., 9, "N") is active (due to the limited types of digits trained so far)
    -   Activation can be done by selection a tflite file with the new trained model in the 'config.ini'
    -   **Details can be found in the [wiki](https://github.com/jomjol/AI-on-the-edge-device/wiki/Neural-Network-Types)** (different types, trained image types, naming convention)

-   Updated  neural network files (and adaption to new naming convention)

-   Published a tool to download and combine log files - **Thanks to **

    -   Files see ['/tools/logfile-tool'](tbd), How-to see [wiki](https://github.com/jomjol/AI-on-the-edge-device/wiki/Gasmeter-Log-Downloader)

-   Bug Fix: InfluxDB enabling in grahic configuration

## [10.6.2](https://github.com/jomjol/AI-on-the-edge-device/releases/tag/v10.6.2), 2022-07-24

Stability Increase

### Added

-   **NEW 10.6.2**: ignore hidden files in model selection (configuration page)

-   **NEW 10.6.1**: Revoke esp32cam & tflite update

-   **NEW 10.6.1**: Bug Fix: tflite-filename with ".", HTML spelling error

-   IndluxDB: direct injection into InfluxDB - thanks to **[wetneb](https://github.com/wetneb)**

-   MQTT: implemented "Retain Flag" and extend with absolute Change (in addition to rate)

-   `config.ini`: removal of modelsize (readout from tflite)

-   Updated analog neural network file (`ana1000s2.tflite`) & digital neural network file (`dig1400s2q.tflite`)

-   TFMicro/Lite: Update (espressif Version 20220716)

-   Updated esp32cam (v20220716)

-   ESP-IDF: Update to 4.4

-   Internal update (CNN algorithm optimizations, reparation for new neural network type)

-   Bug Fix: no time with fixed IP, Postprocessing, MQTT

## [10.5.2](https://github.com/jomjol/AI-on-the-edge-device/releases/tag/v10.5.2), 2022-02-22

Stability Increase

### Changed

-   NEW 10.5.2: Bug Fix: wrong `firmware.bin` (no rate update)
-   NEW 10.5.1: Bug Fix: wrong return value, rate value & PreValue status, HTML: SSID & IP were not displayed
-   MQTT: changed wifi naming to "wifiRSSI"
-   HTML: check selectable values for consistency
-   Refactoring of check postprocessing consistency (e.g. max rate, negative rate, ...)
-   Bug Fix: corrected error in "Check Consistency Increase"

## [10.4.0](https://github.com/jomjol/AI-on-the-edge-device/releases/tag/v10.4.0), 2022-02-12

Stability Increase

### Changed

-   Graphical configuration: select available neural network files (_.tfl,_.tflite) from drop down menu
-   OTA-update: add option to upload tfl / tflite files to the correct location (`/config/`)
    -   In the future the new files will also be copied to the `firmware` directory of the repository
-   Added Wifi RSSI to MQTT information
-   Updated analog neural network file (`ana-s3-q-20220105.tflite`)
-   Updated digital neural network file (`dig-s1-q-20220102.tflite`)
-   Updated build environment to `Espressif 3.5.0`

## [10.3.0] - (2022-01-29)

Stability Increase

### Changed

-   Implemented LED flash dimming (`LEDIntensity`).
    Remark: as auto illumination in the camera is used, this is rather for energy saving. It will not help reducing reflections
-   Additional camera parameters: saturation, contrast (although not too much impact yet)
-   Some readings will have removable "N"s that can not be removed automatically and are handled with an "error" --> no return value in the field "value" anymore (still reported back via field "raw value")
-   Updated esp32 camera hardware driver
-   Bug fix: MQTT, HTML improvements

**ATTENTION:  The new ESP32 camera hardware driver is much more stable on newer OV2640 versions (no or much less reboots) but seems to be not fully compatible with older versions.**

If you have problem with stalled systems you can try the following

-   Update the parameter `ImageQuality` to `12` instead of current value `5` (manually in the `config.ini`)

-   If this is not helping, you might need to update your hardware or stay with version 9.2

## [10.2.0] - (2022-01-14)

Stability Increase

### Changed

-   Due to the updated camera driver, the image looks different and a new setup might be needed

    -   Update reference image
    -   Update Alignment marks

-   Reduce reboot due to camera problems

-   Update esp32-camera to new version (master as of 2022-01-09)

## [10.1.1] - (2022-01-12)

 Stability Increase

### Changed

-   Bug Fix MQTT problem
-   Issue:
    -   Changing from v9.x to 10.x the MQTT-parameter "Topic" was renamed into "MainTopic" to address multiple number meters. This renaming should have been done automatically in the background within the graphical configuration, but was not working. Instead the parameter "Topic" was deleted and "MainTopic" was set to disabled and "undefined".
-   ToDo
    -   Update the `html.zip`
    -   If old `config.ini` available: copy it to `/config`, open the graphical configuration and save it again.
    -   If old `config.ini` not available: reset the parameter "MainTopic" within the `config.ini` manually
    -   Reboot

## [10.1.0] -  (2022-01-09)

Stability Increase

### Changed

-   Reduce ESP32 frequency to 160MHz

-   Update tflite (new source: <https://github.com/espressif/tflite-micro-esp-examples>)

-   Update analog neural network (ana-s3-q-20220105.tflite)

-   Update digital neural network (dig-s1-q-20220102.tflite)

-   Increased web-server buffers

-   bug fix: compiler compatibility

## [10.0.2] - (2022-01-01)

Stability Increase

### Changed

-   NEW v10.0.2: Corrected JSON error

-   Updated compiler toolchain to ESP-IDF 4.3

-   Removal of memory leak

-   Improved error handling during startup (check PSRAM and camera with remark in logfile)

-   MQTT: implemented raw value additionally, removal of regex contrain

-   Normalized Parameter `MaxRateValue`  to "change per minute"

-   HTML: improved input handling

-   Corrected error handling: in case of error the old value, rate, timestamp are not transmitted any more

## [9.2.0] -  (2021-12-02)

External Illumination

### Changed

-   Direct JSON access: `http://IP-ADRESS/json`
-   Error message in log file in case camera error during startup
-   Upgrade analog CNN to v9.1.0
-   Upgrade digital CNN to v13.3.0 (added new images)
-   html: support of different ports

## [9.1.1] - External Illumination (2021-11-16)

### Changed

-   NEW 9.1.1 bug fix: LED implemenetation
-   External LEDs: change control mode (resolve bug with more than 2 LEDs)
-   Additional info into log file
-   Bug fix: decimal shift, html, log file

## [9.0.0] - External Illumination (2021-10-23)

### Changed

-   Implementation of external illumination to adjust positioning, brightness and color of the illumination now set individually
    -   Technical details can be found in the wiki: <https://github.com/jomjol/AI-on-the-edge-device/wiki/External-LED>
        <img src="https://raw.githubusercontent.com/jomjol/ai-on-the-edge-device/master/images/intern_vs_external.jpg" width="500">
-   New housing published for external LEDs and small clearing: <https://www.thingiverse.com/thing:5028229>

## [8.5.0] - Multi Meter Support (2021-10-07)

### Changed

-   Upgrade digital CNN to v13.1.0 (added new images)
-   bug fix: wlan password with space, double digit output

## [8.4.0] - Multi Meter Support (2021-09-25)

### Changed

-   License change (remove MIT license, remark see below)

-   html: show hostname in title and main page

-   configuration:

    -   moved setting `ExtendedResolution` to individual number settings
    -   New parameter `IgnoreLeadingNaN` (delete leading NaN's specifically)
    -   **ATTENTION**: update of the `config.ini` needed (open, adjust `ExtendedResolution`, save)

-   Bug fixing (html, images of recognized numbers)

    **ATTENTION: LICENSE CHANGE - removal of MIT License.**

-   Currently no licence published - copyright belongs to author

-   If you are interested in a commercial usage or dedicated versions please contact the developer
    -   no limits to private usage

## [8.3.0] - Multi Meter Support (2021-09-12)

### Changed

-   Upgrade digital CNN to v12.1.0 (added new images)
-   Dedicated NaN handling, internal refactoring (CNN-Handling)
-   HTML: confirmation after config.ini update
-   Bug fixing

## [8.2.0] - Multi Meter Support (2021-08-24)

### Changed

-   Improve server responsiveness


-   Flow status and prevalue status in overview
-   Improved prevalue handling

## [8.1.0] - Multi Meter Support (2021-08-12)

### Changed

-   GPIO: using the general mqtt main topic for GPIO


-   Upgrade digital CNN to v12.0.0  (added new images)
-   Update tfmicro to new master (2021-08-07)
-   Bug fix: remove text in mqtt value, remove connect limit in wlan reconnet

## [8.0.5] - Multi Meter Support (2021-08-01)

### Changed

-   NEW 8.0.5: bug fix: saving prevalue


-   NEW 8.0.4: bug fix: load config.ini after upgrade
-   NEW 8.0.3: bug fix: reboot during `config.ini` handling, html error
-   NEW 8.0.2: saving roundes prevalue, bug fix html server
-   NEW 8.0.1: bug fix: html handling of parameter `FixedExposure` and `ImageSize`
-   Dual / multi meter support (more than 1 number to be recognized)
    This is implemented with the feature "number" on the ROI definition as well as selected options
-   MQTT: standardization of the naming - including new topics (`json`,  `freeMem`, `uptime`)c
-   Preparation for extended GPIO support (thanks to Zwerk2k) - not tested and fully functional yet
-   Bug fixing: html server, memory leak, MQTT connect, hostname, turn of flash LED

<span style="color: red;">**ATTENTION: the configuration and prevalue files are modified automatically and will not be backward compatible!**</span>

## [7.1.2] MQTT-Update - (2021-06-17)

### Changed

-   NEW: 7.1.2: bug fix setting hostname, Flash-LED not off during reboot


-   NEW: 7.1.1: bug fix wlan password with "="  (again)

-   MQTT error message: changes "no error", send retain flag

-   Update wlan handling to esp-idf 4.1

-   Upgrade digital CNN to v8.7.0  (added new images)

-   Bug fix: MQTT, WLAN, LED-Controll, GPIO usage, fixed IP, calculation flow rate

## [7.0.1] MQTT-Update - (2021-05-13)

### Changed

-   NEW: 7.0.1: bug fix wlan password with "="


-   Upgrade digital CNN to v8.5.0  (added new images)

-   New MQTT topics: flow rate (units/minute), time stamp (last correct read readout)

-   Update MQTT/Error topic to " " in case no error (instead of empty string)

-   Portrait or landscape image orientation in rotated image (avoid cropping)

## [6.7.2] Image Processing in Memory - (2021-05-01)

### Changed

-   NEW 6.7.2: Updated html for setup modus - remove reboot on edit configuration)


-   NEW 6.7.1: Improved stability of camera (back to v6.6.1) - remove black strips and areas

-   Upgrade digital CNN to v8.3.0  (added new type of digits)

-   Internal update: TFlite (v2.5), esp32cam, startup sequence

-   Rollback to espressif v2.1.0, as v3.2.0 shows unstable reboot

-   Bugfix: WLan-passwords, reset of hostname

## [6.6.1] Image Processing in Memory - (2021-04-05)

### Changed

-   NEW 6.6.1: failed SD card initialization indicated by fast blinking LED at startup


-   Improved SD-card handling (increase compatibility with more type of cards)

## [6.5.0] Image Processing in Memory - (2021-03-25)

### Changed

-   Upgrade digital CNN to v8.2.0  (added new type of digits)


-   Supporting alignment structures in ROI definition
-   Bug fixing: definition of  hostname in `config.ini`

## [6.4.0] Image Processing in Memory - (2021-03-20)

### Changed

-   Additional alignment marks for settings the ROIs (analog and digit)


-   Upgrade analog CNN to v7.0.0 (added new type of pointer)

## [6.3.1] Image Processing in Memory - (2021-03-16)

### Changed

-   NEW: 6.3.1: bug fixing in initial edit reference image and `config.ini` (Spelling error in `InitialRotate`)


-   Initial setup mode: bug fixing, error correction
-   Bug-fixing

## [6.2.2] Image Processing in Memory - (2021-03-10)

### Changed

-   NEW 6.2.2: bug fixing


-   NEW 6.2.1: Changed brightness and contrast to default if not enabled (resolves to bright images)

-   Determination of fixed illumination settings during startup - speed up of 5s in each run

-   Update digital CNN to v8.1.1 (additional digital images trained)

-   Extended error message in MQTT error message

-   Image brightness is now adjustable

-   Bug fixing: minor topics

## [6.1.0] Image Processing in Memory - (2021-01-20)

### Changed

-   Disabling of analog / digital counters in configuration


-   Improved Alignment Algorithm (`AlignmentAlgo`  = `Default`,  `Accurate` , `Fast`)
-   Analog counters: `ExtendedResolution` (last digit is extended by sub comma value of CNN)
-   `config.ini`: additional parameter `hostname`  (additional to wlan.ini)
-   Switching of GPIO12/13 via http-interface: `/GPIO?GPIO=12&Status=high/low`
-   Bug fixing: html configuration page, wlan password ("=" now possible)

## [6.0.0] Image Processing in Memory - (2021-01-02)

### Changed

-   **Major change**: image processing fully in memory - no need of SD card buffer anymore

    -   Need to limit camera resolution to VGA (due to memory limits)


-   MQTT: Last Will Testament (LWT) implemented: "connection lost" in case of connection lost to `TopicError`
-   Disabled `CheckDigitIncreaseConsistency` in default configuration - must now be explicit enabled if needed
-   Update digital CNN to v7.2.1 (additional digital images trained)
-   Setting of arbitrary time server in `config.ini`
-   Option for fixed IP-, DNS-Settings in `wlan.ini`
-   Increased stability (internal image and camera handling)
-   Bug fixing: edit digits, handling PreValue, html-bugs

## [5.0.0] Setup Modus - (2020-12-06)

### Changed

-   Implementation of initial setup modus for fresh installation


-   Code restructuring (full compatibility between pure ESP-IDF and Platformio w/ espressif)

## [4.1.1] Configuration editor - (2020-12-02)

### Changed

-   Bug fixing: internal improvement of file handling (reduce not responding)

## [4.1.0] Configuration editor - (2020-11-30)

### Changed

-   Implementation of configuration editor (including basic and expert mode)


-   Adjustable time zone to adjust to local time setting (incl. daylight saving time)

-   MQTT: additional topic for error reporting

-   standardized access to current logfile via `http://IP-ADRESS/logfileact`

-   Update digital CNN to v7.2.0, analog CNN to 6.3.0

-   Bug fixing: truncation error,  CheckDigitConsistency & PreValue implementation

## [4.0.0] Tflite Core - (2020-11-15)

### Changed

-   Implementation of rolling log-files


-   Update Tflite-Core to master@20201108 (v2.4)

-   Bug-fixing for reducing reboots

## [3.1.0] MQTT-Client - (2020-10-26)

### Changed

-   Update digital CNN to v6.5.0 and HTML (Info to hostname, IP, ssid)

-   New implementation of "checkDigitConsistency" also for digits

-   MQTT-Adapter: user and password for sign in MQTT-Broker

## [3.0.0] MQTT-Client  (2020-10-14)

### Changed

-   Implementation of MQTT Client


-   Improved Version Control
-   bug-fixing

## [2.2.1] Version Control  (2020-09-27)

### Changed

-   Bug-Fixing (hostname in wlan.ini and error handling inside flow)

## \[2.2.0| Version Control  (2020-09-27)

### Changed

-   Integrated automated versioning system (menu: SYSTEM --> INFO)


-   Update Build-System to PlatformIO - Espressif 32 v2.0.0 (ESP-IDF 4.1)

## [2.1.0] Decimal Shift, Chrome & Edge  (2020-09-25)

### Changed

-   Implementation of Decimal Shift


-   Update default CNN for digits to v6.4.0

-   Improvement HTML

-   Support for Chrome and Edge

-   Reduce logging to minimum - extended logging on demand

-   Implementation of hostname in wlan.ini (`hostname = "HOSTNAME")`

-   Bug fixing, code corrections

## [2.0.0] Layout update  (2020-09-12)

### Changed

-   Update to **new and modern layout**
-   Support for Chrome improved
-   Improved robustness: improved error handling in auto flow reduces spontaneous reboots
-   File server: Option for "DELETE ALL"
-   WLan: support of spaces in SSID and password
-   Reference Image: Option for mirror image, option for image update on the fly
-   additional parameter in `wasserzaehler.html?noerror=true`  to suppress an potential error message
-   bug fixing

## [1.1.3](2020-09-09)

### Changed

-   **Bug in configuration of analog ROIs corrected** - correction in v.1.0.2 did not work properly


-   Improved update page for the web server (`/html` can be updated via a zip-file, which is provided in `/firmware/html.zip`)
-   Improved Chrome support

## [1.1.0](2020-09-06)

### Changed

-   Implementation of "delete complete directory"
    **Attention: beside the `firmware.bin`, also the content of `/html` needs to be updated!**

## [1.0.2](2020-09-06)

### Changed

-   Bug in configuration of analog ROIs corrected


-   minor bug correction

## [1.0.1](2020-09-05)

### Changed

-   preValue.ini Bug corrected


-   minor bug correction

## [1.0.0](2020-09-04)

### Changed

-   **First usable version** - compatible to previous project (<https://github.com/jomjol/water-meter-system-complete>)


-   NEW:
    -   no docker container for CNN calculation necessary
    -   web based configuration editor on board

## [0.1.0](2020-08-07)

### Changed

-   Initial Version


[15.1.1]: https://github.com/jomjol/AI-on-the-edge-device/compare/v15.1.0...v15.1.1
[15.1.0]: https://github.com/jomjol/AI-on-the-edge-device/compare/v15.0.3...v15.1.0
[15.0.3]: https://github.com/jomjol/AI-on-the-edge-device/compare/v14.0.3...v15.0.3
[14.0.3]: https://github.com/jomjol/AI-on-the-edge-device/compare/v13.0.8...v14.0.3
[13.0.8]: https://github.com/jomjol/AI-on-the-edge-device/compare/v12.0.1...v13.0.8
[13.0.7]: https://github.com/jomjol/AI-on-the-edge-device/compare/v12.0.1...v13.0.7
[13.0.5]: https://github.com/jomjol/AI-on-the-edge-device/compare/v12.0.1...v13.0.5
[13.0.4]: https://github.com/jomjol/AI-on-the-edge-device/compare/v12.0.1...v13.0.4
[13.0.1]: https://github.com/jomjol/AI-on-the-edge-device/compare/v12.0.1...v13.0.1
[12.0.1]: https://github.com/jomjol/AI-on-the-edge-device/compare/v11.3.1...v12.0.1
[11.4.3]: https://github.com/haverland/AI-on-the-edge-device/compare/v10.6.2...v11.4.3
[11.4.2]: https://github.com/haverland/AI-on-the-edge-device/compare/v10.6.2...v11.4.2
[11.3.9]: https://github.com/haverland/AI-on-the-edge-device/compare/v10.6.2...v11.3.9
