<!-- GENERATED from https://docs.indigodomo.com/2026.1/user/release-notes-archive/ by tools/refresh_canonical.py — DO NOT EDIT. Run the script to refresh. -->

# Release Notes Archive

Release notes for Indigo versions older than the ones on the [Release Notes](release-notes.md)
page, newest first, back to Indigo 2021.1 — the first release built on Python 3 and plugin API
3.0. Releases before that (Indigo 7.5 and earlier, back to 1.0 in 2003) are listed in the
[full release list on the forums](https://forums.indigodomo.com/viewtopic.php?p=176176), which
links to each one's announcement.

## Indigo 2023.1.0 — October 3, 2023 { #2023-1-0 }

Indigo 2023.1 adds **Run Apple Shortcuts** and **Get Contents of URL** actions, **Local Secrets**
and API key caching in the Web Server, Insteon i3 support, and a set of Zooz 700-series devices.
**Python 2 plugins and scripts are no longer directly supported.** macOS 10.12 Sierra remains the
minimum. Installs to `…/Perceptive Automation/Indigo 2023.1/` with a client named *Indigo 2023.1*.
See the [blog announcement](https://www.indigodomo.com/blog/2023/10/03/announcing-indigo-20231/).

### General { #2023-1-0-general }

- New actions: **Run Apple Shortcuts** (optionally passing arguments) and **Get Contents of URL** (optionally storing the result in a variable)
- The Write to Log action gained log levels
- Mac client:
    - Fixed the action item count text in dark mode and the Settings/Preferences naming inconsistency
    - Fixed plugins with a serial-port popup failing when the Python `lxml` module was installed
    - The *Restart Server* button in the server settings dialog is always enabled
- Fixed truncated sprinkler valve status reports in the Event Log.
- **NOAA Weather:** fixed misbehavior when a weather station temporarily disappears from the NOAA
  API.
- **Insteon:**
    - Support for the i3 Keypad (KP014)
    - New actions and menu items *Set i3 Dimmer/Relay Mode* and *Set i3 Dial Off Behavior*

### Z-Wave { #2023-1-0-z-wave }

- **New devices:**
    - Zooz ZST10 USB controller (700 S2 series), ZEN32 Scene Controller, ZEN72 Dimmer, ZEN73 Toggle Switch and ZEN77 Dimmer
    - Inovelli 2-Channel Outdoor Relay

### Indigo Touch for Web and the Web Server { #2023-1-0-indigo-touch-for-web-and-the-web-server }

- **API key caching**, so validation does not fail when your Indigo Account cannot be reached,
  and **Local Secrets** as an alternative to API keys that never needs a validation call.
- New **Advanced Web Server Settings…** in the Indigo menu: debug logging, hide security logging
  (not recommended) and a *Clear Cache* button for the API key cache.
- Fixed Indigo Touch showing an error when a Control Page's refreshing image fails to load, and
  excessive CPU use with many refreshing images on one page.
- *Copy ID* in the device menu
- Light/dark choice is remembered and the toggle restyled
- Tooltips for tab descriptions and clipped state names
- Miscellaneous refinements from customer feedback

### Indigo 2023.1.1 — October 17, 2023 { #2023-1-1 }

- Fixed errors in the Event Log when the Shortcuts list was empty.
- Fixed the server restarting when the Mac client was launched while the server was already
  running in the background.
- Fixed the Aeotec Dual Nano Switch failing with an error.

## Indigo 2022.2.0 — February 23, 2023 { #2022-2-0 }

Indigo 2022.2's headline is a **completely rewritten Indigo Web Server** with a new browser-based
UI (Indigo Touch for Web) and new HTTP and WebSocket APIs. It also adds Apple Shortcuts
capabilities, three new NOAA Weather devices, and a long list of Z-Wave devices. macOS 10.12 Sierra
remains the minimum; installation takes several minutes and the progress bar is not accurate.
Installs to `…/Perceptive Automation/Indigo 2022.2/` with a client named *Indigo 2022.2*. See the
[blog announcement](https://www.indigodomo.com/blog/2023/02/23/announcing-indigo-20222/).

### General { #2022-2-0-general }

- New built-in web server and browser-based UI.
- New Apple Shortcuts capabilities
- Improved browser client and Indigo Touch performance
- Better error reporting for XML file and data packet errors
- The installer corrects the Scripts folder's ownership and permissions
- Fixed 100% CPU use that could prevent the client from connecting after installation.
- **NOAA Weather:** three new devices — Forecast, Current Conditions and Weather Alerts — and a
  temperature display setting.
- **Email+:** fixed SMTP connections to old (TLSv1.0) mail servers.

### Z-Wave { #2022-2-0-z-wave }

- **New devices:**
    - Aeotec Outdoor Smart Plug (ZWA042)
    - Eva Logik 2-Channel Outdoor Smart Plug (ZW97)
    - Heiman Smoke Detectors (HS1SA-Z, HS3SA-Z)
    - Inteset Door/Window Sensor
    - HeatIt Z-Smoke Multisensor
    - Kwikset Keypad Door Lock (HomeConnect 620)
    - LinearLinc/GoControl Irrigation Controller (WI15VZ)
    - MCOHome Heating Thermostat (MH7H), Touch Panel Double Switch (MH-S412), Touch Panel Shutter (MH-C421) and Touch Panel Switch (MH-S411)
    - Ring Outdoor Contact Sensor
    - Saykey Curtain Motor Control (SK-3007-05)
    - Vision Multisensor (ZP3111)
    - Zooz Dry Contact Relay (ZEN51), Double Outlet Relay (ZEN14), Double Relay (ZEN52), Relay Switch (ZEN76), Smart Plug (ZEN04), Temperature and Humidity Sensor (ZSE44), Tilt/Shock Sensor (ZSE43) and Toggle Switch (ZEN23)
    - New variants of the Fibaro Dimmer 2 (FGD212), Double Smart Module/Switch (FGS224) and Motion Sensor (FGMS001), and of the Neo CoolCam Multi Sensor (NAS-PD07Z)
- Fixed the HeatIt Thermostat (Z-TRM3), the Inovelli Dimmer Switch (LZW31) settings UI, sync failures on older modules such as the Intermatic relay, and Fibaro FGS224 associations
- Changed how the Zooz Double Plug (ZEN25) USB outlet is treated

### For scripters and plugin developers { #2022-2-0-for-scripters-and-plugin-developers }

- API version **3.2**.
- New HTTP and WebSocket APIs.
- New `indigo.server.getReflectorStatus()`, returning `licenseStatus`, `reflectorURL` and
  `reflectorStatusMsg`.
- The client/UI plugin request timeout is one hour while debugging.

### Indigo 2022.2.1 — April 4, 2023 { #2022-2-1 }

- Fixed an installer problem where websockets 11's incompatible changes stopped the web server from starting
- Removed the deprecated HTTP Basic Authentication option from the Start Local Server dialog
- Web Server:
    - Faster through browser caching and API key caching
    - API keys masked in log entries
    - Fixed a `_queue_message` exception
    - Removed extraneous debug logging
    - The log-feed WebSocket's initial events are now in chronological order
    - Added the missing JavaScript MIME type
- Indigo Touch for Web:
    - Control Pages can authenticate with an `api-key` in the URL (use only on the LAN or over the reflector's HTTPS)
    - Hover tooltips for state names and values
- **SQL Logger:** no more pruning-table log entries when logging is disabled. **NOAA Weather:**
  fixed creating a new weather conditions device and the Celsius label.
- **Insteon:** i3 OutletLinc (WR01), i3 Paddle (PS01) and i3 Dial (DS01).
- **Z-Wave:**
    - Zooz 800 Stick (ZST39) USB controller
    - Eva Logik Outlet Mini Plug-In Socket (MP21ZP)
    - Another Fibaro Dimmer 2 (FGD212) variant
    - Fixed Zooz ZSE43 state updates

### Indigo 2022.2.2 — April 6, 2023 { #2022-2-2 }

- Fixed Control Page refreshing images whose file URLs contain spaces, Control Pages opening at
  the wrong window size on macOS, and at the wrong scale on iOS.

## Indigo 2022.1.0 — May 10, 2022 { #2022-1-0 }

Indigo 2022.1 brings **macOS 12.3 compatibility** and **native Python 3** for plugins and scripts:
all embedded and external Python scripts now run under Python 3.10, and older plugins keep running
but show a warning in the Event Log and a yellow status icon. macOS 10.12 Sierra remains the
minimum. Installs to `…/Perceptive Automation/Indigo 2022.1/` with a client named *Indigo 2022.1*.
See the [blog announcement](https://www.indigodomo.com/blog/2022/05/10/announcing-indigo-20221/).

### General { #2022-1-0-general }

- macOS Monterey 12.3 compatibility
- Indigo Python scripts execute with Python 3.10
- *Show Indigo Server Install Folder* in the Help menu.
- More verbose logging of script errors and of linked script files that cannot be found
- Legacy plugins are logged at startup and marked with a yellow icon in the Plugins menu
- Better handling of incompatible plugins at install and startup
- Dark Mode appearance improved in some windows
- Menu UI improved when the client is not connected

### Z-Wave { #2022-1-0-z-wave }

- Actions for the Zooz ZEN72 and ZEN77 dimmers (default brightness, LED brightness, LED color)
- A Zooz Remote Switch (ZEN34) setting to hide battery-level updates from the Event Log
- Relay mode for the HomeSeer Wall Relay Switch (HS-WX300)
- New variants of the First Alert Smoke/CO Alarm (ZCOMBO) and Aeotec Door/Window Sensor 7 (ZWA011).
- Fixed syncing of the Zooz Multisiren (ZSE19) and GE Smart Motion Switch (26931) definitions
- Fixed a Fibaro Shutter Controller (FGR223) parameter bug

### For scripters and plugin developers { #2022-1-0-for-scripters-and-plugin-developers }

- API version **3.0**
- Plugins run under Python 3.10
- `indigo.kStateImageSel.None` is now `indigo.kStateImageSel.NoImage` (`None` is reserved in
  Python 3).

### Indigo 2022.1.1 — May 26, 2022 { #2022-1-1 }

- Z-Wave: added the Zooz Relay Switch (ZEN71)
- Fixed module syncing failures
- Fixed the plugin API's `substituteVariable` and `substituteDeviceState` not being found.

### Indigo 2022.1.2 — June 29, 2022 { #2022-1-2 }

- **Email+:** better SMTP compatibility — no redundant EHLO commands, no empty CC/BCC fields.
- Z-Wave: fixed trigger scene-name mapping for the Zooz ZEN77 and support for the ZEN72
- Fixed configuration parameters sometimes failing to set, errors while processing module-awake commands, and the device submission page not opening in the browser
- API version **3.1**
- New optional `Devices.xml` attribute `allowUserCreation` (default true) lets a plugin keep a device type out of the New Device dialog's model menu

## Indigo 2021.2.0 — December 16, 2021 { #2021-2-0 }

Indigo 2021.2 adds context-menu conveniences in the Mac client, message-broadcast and
energy-polling settings for Z-Wave devices, a long list of new Z-Wave devices, and a large set of
plugin API additions for web-serving plugins. **The minimum macOS is 10.12 Sierra.** Installs to
`…/Perceptive Automation/Indigo 2021.2/` with a client named *Indigo 2021.2*; the
`IndigoWebServer` folder is renamed `Web Assets`. See the
[blog announcement](https://www.indigodomo.com/blog/2021/12/16/announcing-indigo-20212/).

### General { #2021-2-0-general }

- *Copy Substitution String* for device states and variables
- *Copy Plugin ID* in each plugin's submenu
- *Show Web Assets Folder* in the Help menu
- *Print Device Details* in the device context menu
- Better logging of server file I/O errors.
- **Alexa:** fixed a device definition publishing bug. **Email+:** fixed timeout handling and
  added email validation.
- **Insteon:** relay modules are excluded from All Lights On/Off actions.

### Z-Wave { #2021-2-0-z-wave }

- Device settings for message broadcasts and energy/power polling.
- **New devices:**
    - Aeotec Illumino Wall Dimmer (ZWA037) and Wall Switch (ZWA038)
    - Dragon Plug-In Dimmer (PD-100)
    - GoControl/LinearLinc LED PAR38 Bulb (LBR30Z-1)
    - HeatIt Thermostat (Z-TRM3)
    - HomeSeer Wall Dimmer/Switch (HS-WX300)
    - Heltun Touch Panel Switches (HE-TPS01 through HE-TPS04)
    - Minoston 2-Channel Smart Plug (MP20Z)
    - Neo CoolCam Multi Sensor (NAS-PD07Z)
    - Ring Flood/Freeze Sensor
    - Zooz ZEN72, ZEN77 and ZEN24 dimmers and switches and Open/Close XS Sensor (ZSE41)
- Configuration parameters for the Zooz Water Leak Sensor (ZSE42)
- Relay timers for the Heltun Relay Switch Quinto (HE-RS01)
- Fixed the GE Smart Motion Switch (26931) definition

### For scripters and plugin developers { #2021-2-0-for-scripters-and-plugin-developers }

- Web-serving plugins: file streaming, static content over the Web Server's HTTP calls, custom
  error-page text, relative URLs in plugin dialogs, a URL element on MenuItem and PluginConfig, the
  full file path in the action props dict for `/message/` calls, and a new *Example HTTP
  Responder* plugin in the SDK.
- `indigo.Dict` / `indigo.List` convert to their Python equivalents
- `indigo.Device` converts to a dict of all its properties
- `indigo.util.JSONDateEncoder`
- APIs for the plugin folder path, support URL and web server URL.
- Fixed `api_key` query argument handling in CherryPy redirects.

## Indigo 2021.1.0 — June 17, 2021 { #2021-1-0 }

Indigo 2021.1 is the release that brought **native Alexa integration**, a **Universal Binary**
(Apple silicon and Intel), the **Email+** plugin, OAuth and API keys in the Web Server, and
automatic relaunch of the server after a crash. **The minimum macOS is 10.12 Sierra.** It is also
the first release to use the year-based install path,
`…/Perceptive Automation/Indigo 2021.1/`, and a client named *Indigo 2021.1*; the
`IndigoWebServer` folder became `Web Assets`. See the
[blog announcement](https://www.indigodomo.com/blog/2021/06/17/announcing-indigo-2021-1/).

### General { #2021-1-0-general }

- Native Alexa integration
- OAuth (for Alexa, Google Home and other services), API keys and other Web Server improvements, with revamped REST API authentication
- Universal Binary — native on Apple silicon and Intel.
- **Email+** replaces the built-in email handling and the Better Email plugin (thanks to Joe
  @FlyingDiver for contributing it). If you had email triggers or actions, confirm they still work
  after the automatic conversion.
- The server relaunches itself after a crash
- Sunrise/sunset calculations get the Mac's location from macOS more reliably
- Double-click plugin installation handles updating a plugin with the same version number
- Worked around a macOS bug that stopped some variable names and values from being editable
- **Insteon:** fixed duplicate links being created in some modules during sync.

### Z-Wave { #2021-1-0-z-wave }

- **New:**
    - Z-Wave.net USB controller
    - Jasco Smart Plug-in Lamp Dimmer (ZW3104)
    - GoControl/LinearLinc Garage Door Controller (GD00Z-8)
    - Ring Contact Sensor (Gen 2)
    - Zooz Remote Switch (ZEN34) and Multisiren (ZSE19)
    - KAS Keypad Door Lock (LS-8015-MM)
    - Everspring Motion Sensor (SP815)
    - FireAngel Smoke Detector (ST-630)
    - New variants of the First Alert Smoke Alarm (ZSMOKE) and MCOHome CO2 Monitor (MH9-CO2)
    - Preliminary support for the Heltun Touch Panel Switch Quinto (HE-TPS05) and Relay Switch Quinto (HE-RS01) — re-syncing may change device order and types
    - Inovelli LZW31-SN configuration-button double-tap scene trigger
    - More parameters for the Zooz Power Switch (ZEN15)
- **Fixed:**
    - Zooz ZEN26/ZEN27 button trigger names
    - Swidget Smart Outlet (R1015S) power reporting
    - Fibaro Leak Sensor (FGFS101) tamper detection
    - Qubino Smart Meter Din Rail (ZMNHXD)
    - Vision Shock and Vibration Sensor (ZS5101)
    - Vision Door/Window Sensor (ZD2102+) external switch broadcasting setting

### For scripters and plugin developers { #2021-1-0-for-scripters-and-plugin-developers }

- API version **2.5**.
- Plugins can handle arbitrary HTTP requests.
- New `indigo.device.groupWithDevice(dev, other)` and `indigo.device.ungroupDevice(dev)` (do not call while the device factory UI is open)
- `indigo.server.getReflectorURL()`
- `indigo.server.licenseStatus`
- An `IndigoLogHandler` on the plugin base class so other modules can log with their own type

### Indigo 2021.1.1 — August 5, 2021 { #2021-1-1 }

- French, German, Italian and Spanish localizations, in preparation for the Alexa skill
- Control Page refreshing images up to 1.5 MB over direct connections
- **Alexa:** fixed discovery of devices without an address, and errors from Unicode values. Fixed
  emails with non-ASCII subjects, and some legacy web server plugins failing to load.
- **Z-Wave:**
    - Zooz S2 Stick (ZST10) USB controller
    - Aeotec Door/Window Sensor 7 (ZWA011), Multi Sensor 7 (ZWA024) and Water Sensor 7 (ZWA018)
    - Custos Ball Valve Servo (BVS-ZWU)
    - GE Dual Smart Dimmer (28175 / ZW3106)
    - HomeSeer Floodlight Sensor (HS-FLS100-G2)
    - Zooz Universal Relay (ZEN17), Motion Sensor (ZSE18), Q Multi Sensor (ZSE11) and Scene Controller (ZEN32)
    - A new Remotec IR Thermostat Bridge (ZXT-600) variant
    - More parameters for the Aeotec Water Sensor 7 Pro (ZWA019) and Zooz Outdoor Motion Sensor (ZSE29)
    - Fixed FortrezZ Flow Meter (FMI) updates and devices wrongly disabled until the next sync (Qubino RGBW, Aeotec Radiator Thermostat)
- REST API: optional `api_key` query argument as an alternative to the `Authorization` header.

### Indigo 2021.1.2 — October 28, 2021 { #2021-1-2 }

- Fixed the main window UI under macOS Monterey
- Favicons in Safari tabs
- Better handling of multiple servers accidentally launched under different macOS user accounts
- **Z-Wave:**
    - Zooz Water Leak Sensor (ZSE42)
    - New devices default to no polling, to reduce collisions and congestion

<!-- Fidelity note: these blocks were derived from the forum posts (p=220560, p=216280,
     p=210031, p=206919, p=203440) through a fetch that summarizes; 2021.1 was re-fetched verbatim,
     the others were not. The source posts are the authority. -->
