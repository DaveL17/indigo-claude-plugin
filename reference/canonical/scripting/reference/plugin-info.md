<!-- GENERATED from https://docs.indigodomo.com/2026.1/scripting/reference/plugin-info/ by tools/refresh_canonical.py — DO NOT EDIT. Run the script to refresh. -->

# Plugin Info

`indigo.server.getPlugin()` and [`indigo.server.getPluginList()`](server-commands.md#get-plugin-list)
return a `PluginInfo` object describing an installed plugin. It carries the plugin's identity and
its Plugin Store status, and it is how a script restarts a plugin or runs one of the actions that
plugin defines.

```python
myPlugin = indigo.server.getPlugin("com.perceptiveautomation.indigoplugin.timersandpesters")
if myPlugin.isEnabled():
    indigo.server.log(f"{myPlugin.pluginDisplayName} {myPlugin.pluginVersion} is enabled")
```

!!! note "A plugin's own API is not described here"
    `PluginInfo` is the same for every plugin. What a *specific* plugin can do — the action type
    ids you pass to [Execute Action](#execute-action), and the properties each one takes — is
    defined by that plugin and documented by its author. See
    [Scripting Indigo Plugins](../tutorial.md#scripting-indigo-plugins) for a worked example.

<span class="ca">**Class Properties**</span>

All properties are read-only.

| Property                                       | Type    | Description                                                                 |
|------------------------------------------------|---------|-----------------------------------------------------------------------------|
| `pluginId`          | string  | the plugin's unique id, e.g. `com.company.pluginId`                          |
| `pluginDisplayName` | string  | the human-readable plugin name, as shown in the Plugins menu                 |
| `pluginVersion`     | string  | the installed version string                                                 |
| `pluginFolderPath`  | string  | POSIX path to the installed plugin bundle                                    |
| `pluginBundleId`    | string  | the plugin bundle's macOS bundle identifier                                  |
| `apiVersion`        | string  | the API version the plugin declares it is written against                    |
| `serverApiVersion`  | string  | the minimum server API version the plugin requires                           |
| `priority`          | integer | the plugin's load priority                                                   |
| `debuggingEnabled`  | boolean | true if debugging is currently enabled for the plugin                        |
| `isLoaded`          | boolean | true if the plugin process is loaded                                         |
| `updateAvailable`   | boolean | true if the Plugin Store has a newer version than the one installed          |
| `latestVersion`     | string  | the newest version string available in the Plugin Store                      |
| `storeDescription`  | string  | the plugin's Plugin Store description                                        |
| `storeDownloadURL`  | string  | URL to download the plugin                                                   |
| `storeReleaseNotesURL` | string | URL to the plugin's release notes                                           |
| `storeChangelogURL` | string  | URL to the plugin's changelog                                                |

!!! tip "`isLoaded` and `isRunning()` are not the same thing"
    `isLoaded` reports whether the plugin process is loaded. [Is Running](#is-running) asks the
    server whether it is running right now. Use the method when you are about to act on the
    plugin, since a property read from a `PluginInfo` you fetched earlier may be stale.

## Commands (PluginInfo.*) { .ref-head-no-code }

These are called on the object rather than on `indigo.server`.

### Is Installed { #is-installed .ref-head-no-code }

Returns `True` if the plugin is installed.

<span class="ca">**Command Syntax Examples**</span>

`myPlugin.isInstalled()`

### Is Enabled { #is-enabled .ref-head-no-code }

Returns `True` if the plugin is enabled. A disabled plugin is installed but not running, and
will not appear in `getPluginList()` unless you pass `includeDisabled=True`.

<span class="ca">**Command Syntax Examples**</span>

`myPlugin.isEnabled()`

### Is Running { #is-running .ref-head-no-code }

Returns `True` if the plugin process is currently running.

<span class="ca">**Command Syntax Examples**</span>

`myPlugin.isRunning()`

### Restart { #restart .ref-head-no-code }

Restarts the plugin process.

<span class="ca">**Command Syntax Examples**</span>

`myPlugin.restart()`

`myPlugin.restart(waitUntilDone=False)`

<span class="ca">**Parameters**</span>

| Parameter                                  | Required | Type    | Description                                                              |
|---------------------------------------------|----------|---------|--------------------------------------------------------------------------|
| `waitUntilDone` | No       | boolean | wait for the restart to finish before returning (defaults to `True`)     |

!!! warning "Don't restart the plugin you are running inside"
    A plugin restarting itself from its own script will kill the process running that script.

### Restart And Debug { #restart-and-debug .ref-head-no-code }

Restarts the plugin process with debugging enabled, the same as the plugin's `Enable Debugging`
menu item.

<span class="ca">**Command Syntax Examples**</span>

`myPlugin.restartAndDebug()`

<span class="ca">**Parameters**</span>

| Parameter                                  | Required | Type    | Description                                                              |
|---------------------------------------------|----------|---------|--------------------------------------------------------------------------|
| `waitUntilDone` | No       | boolean | wait for the restart to finish before returning (defaults to `True`)     |

### Execute Action { #execute-action .ref-head-no-code }

Executes one of the actions the plugin defines. Returns whatever the plugin's action returns — a
dictionary or a string — or `None` if `waitUntilDone` is `False`.

<span class="ca">**Command Syntax Examples**</span>

`myPlugin.executeAction("actionTypeId")`

`myPlugin.executeAction("actionTypeId", deviceId=123456789, props={"key": "value"})`

<span class="ca">**Parameters**</span>

| Parameter                                   | Required | Type       | Description                                                                                          |
|----------------------------------------------|----------|------------|------------------------------------------------------------------------------------------------------|
| `actionTypeId`   | Yes      | string     | the id of the action to execute, as defined in the plugin's `Actions.xml`                             |
| `deviceId`       | No       | integer    | the device to act on, for a device-specific action (defaults to `0`, meaning none)                    |
| `props`          | No       | dictionary | the action's properties, as the plugin's ConfigUI would supply them (defaults to `None`)              |
| `waitUntilDone`  | No       | boolean    | wait for the action to finish and return its result (defaults to `True`)                              |

See [Scripting Indigo Plugins](../tutorial.md#scripting-indigo-plugins) for a worked example, and
the [Plugin Developer's Guide](../../plugin-dev/guide.md) for how a plugin defines its actions.
