<!-- GENERATED from https://docs.indigodomo.com/2026.1/scripting/reference/server-commands/ by tools/refresh_canonical.py — DO NOT EDIT. Run the script to refresh. -->

# Server Properties and Commands (indigo.server.*)

!!! abstract "In this guide"
    These are properties and commands that aren't associated with any specific object type and are inside the indigo.server.* command namespace.

## Properties For Connected Indigo Server { .ref-head-no-code }

| Property                                    | Type    | Writable | Description                                                                                                                   |
|---------------------------------------------|---------|----------|-------------------------------------------------------------------------------------------------------------------------------|
| `address`        | string  | No       | the IP address of the currently connected Indigo Server                                                                       |
| `apiVersion`     | string  | No       | <span class="api-badge">[API v1.7](https://www.indigodomo.com/indigo/api_release_notes/1.7/)</span> the currently connected Indigo Server plugin API version as a string (ex: "1.7")     |
| `connectionGood` | boolean | No       | true if the connection to the Indigo Server is currently good                                                                 |
| `licenseStatus`  | string  | No       | <span class="api-badge">[API v2.5](https://www.indigodomo.com/indigo/api_release_notes/2.5/)</span> returns one of the values specified in the `indigo.kLicenseStatus` enumeration below |
| `portNum`        | integer | No       | the port number of the currently connected Indigo Server                                                                      |
| `tags`           | dictionary | No    | <span class="api-badge">[API v3.9](https://www.indigodomo.com/indigo/api_release_notes/3.9/)</span> the entire [tag library](#tag-library) as a dictionary mapping each tag name to a dictionary of its colors - see [Tag Library](#tag-library) below  |
| `version`        | string  | No       | the currently connected Indigo Server version string                                                                          |

## License Status Enumeration { .ref-head-no-code }

| `indigo.kLicenseStatus` |                                                                                  |
|----------------------------------------------------|----------------------------------------------------------------------------------|
| Value                                              | Description                                                                      |
| `ActiveTrial`           | the license is a trial                                                           |
| `ActiveSubscription`    | license has an active Indigo Up-to-Date subscription (access to a reflector)     |
| `ExpiredSubscription`   | license has an expired Indigo Up-to-Date subscription (no access to a reflector) |
| `Unknown`               | license is in an unknown state                                                   |

## Broadcast to Subscribers { .ref-head-no-code }

This command will broadcast a message to other plugins that have subscribed to the specified plugin's messages.

<span class="ca">**Command Syntax Examples**</span>

`indigo.server.broadcastToSubscribers(messageName)`

## Calculate Sunrise { .ref-head-no-code }

This command will return a datetime object that represents the sunrise for the specified day (or the next sunrise if no date is passed in).

<span class="ca">**Command Syntax Examples**</span>

```python
indigo.server.calculateSunrise()
indigo.server.calculateSunrise(myDateObject)
```

<span class="ca">**Parameters**</span>

| Parameter                                | Required | Type                                       | Description                                                                                                |
|------------------------------------------|----------|--------------------------------------------|------------------------------------------------------------------------------------------------------------|
| <span class="nw">direct parameter</span> | No       | `datetime.date` | a `datetime.date` object representing the day to calculate the sunrise time for |

## Calculate Sunset { .ref-head-no-code }

This command will return a datetime object that represents the sunset for the specified day (or the next sunset if no date is passed in).

<span class="ca">**Command Syntax Examples**</span>

```python
indigo.server.calculateSunset()
indigo.server.calculateSunset(myDateObject)
```

<span class="ca">**Parameters**</span>

| Parameter                                | Required | Type                                       | Description                                                                                                |
|------------------------------------------|----------|--------------------------------------------|------------------------------------------------------------------------------------------------------------|
| <span class="nw">direct parameter</span> | No       | `datetime.date` | a `datetime.date` object representing the day to calculate the sunset time for |

## Event Log List { .ref-head-no-code }

This command will return a string that contains the latest log entries. Each line is terminated with a line feed character.

<span class="ca">**Command Syntax Examples**</span>

```python
indigo.server.getEventLogList()
indigo.server.getEventLogList(lineCount=5)
indigo.server.getEventLogList(showTimeStamp=False)
indigo.server.getEventLogList(lineCount=5, showTimeStamp=False)
indigo.server.getEventLogList(returnAsList=True, lineCount=5)
```

<span class="ca">**Parameters**</span>

| Parameter     | Required | Type    | Description                                                                                                                                                                            |
|---------------|----------|---------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| returnAsList  | No       | boolean | if true a list of dicts is returned containing individual log entry attributes; if false a string containing a textual description of the log lines is returned - the default is false |
| lineCount     | No       | integer | the number of lines to return from the event log starting from newest and going backwards in time - the default is 1500                                                                |
| showTimeStamp | No       | boolean | indicate whether every line should have its timestamp prepended to the log entry - the default is true                                                                                 |

## Get Database File Name { .ref-head-no-code }

Returns the name of the current database (without the file extension). It takes no parameters.

<span class="ca">**Command Syntax Examples**</span>

`name=indigo.server.getDbName()`

## Get Database File Path { .ref-head-no-code }

Returns the POSIX path to the current database file (includes the file name with extension). It takes no parameters.

<span class="ca">**Command Syntax Examples**</span>

`name=indigo.server.getDbFilePath()`

## Get Deprecated Elements { .ref-head-no-code }

Returns the server's list of elements that have attributes or properties that are now deprecated.

<span class="ca">**Command Syntax Examples**</span>

`name=indigo.server.getDeprecatedElems(includeWarnings=[True/False])`

## Get Install Folder Path { .ref-head-no-code }

Returns the POSIX path to the current Indigo installation path. Useful if you want to manipulate files (like graphics and scripts) that are in the Indigo installation path. It takes no parameters.

<span class="ca">**Command Syntax Examples**</span>

`name=indigo.server.getInstallFolderPath()`

## Get Latitude and Longitude { .ref-head-no-code }

Returns a list of floating point numbers where the first float is the latitude and the second (and last) is the longitude. It takes no parameters.

<span class="ca">**Command Syntax Examples**</span>

```python
latLong = indigo.server.getLatitudeAndLongitude()
lat = latLong[0]
long = latLong[1]
```

## Get Plugin { .ref-head-no-code }

Returns a [`PluginInfo`](plugin-info.md) object given the plugin id.

<span class="ca">**Command Syntax Examples**</span>

`myPlugin=indigo.server.getPlugin("com.company.pluginId")`

<span class="ca">**Parameters**</span>

| Parameter                                | Required | Type   | Description                      |
|------------------------------------------|----------|--------|----------------------------------|
| <span class="nw">direct parameter</span> | Yes      | string | the id of the plugin to retrieve |

See [Plugin Info](plugin-info.md) for the object's properties and methods, and
[scripting plugins](../tutorial.md#scripting-indigo-plugins) for details and examples of using this method.

## Get Plugin List { .ref-head-no-code }

<span class="api-badge">[API v2.4](https://www.indigodomo.com/indigo/api_release_notes/2.4/)</span> Returns a list of [`PluginInfo`](plugin-info.md) object instances. By default, only *enabled* plugins are returned — pass `includeDisabled=True` to get disabled ones as well.

<span class="ca">**Command Syntax Examples**</span>

`enabled_plugin_list=indigo.server.getPluginList()`

`all_plugin_list=indigo.server.getPluginList(includeDisabled=True)`

<span class="ca">**Parameters**</span>

| Parameter                               | Required | Type    | Description                                                                 |
|-----------------------------------------|----------|---------|-----------------------------------------------------------------------------|
| <span class="nw">includeDisabled</span> | No       | boolean | include disabled plugins in addition to enabled ones (defaults to `False`)  |

## Get Reflector URL { .ref-head-no-code }

<span class="api-badge">[API v2.5](https://www.indigodomo.com/indigo/api_release_notes/2.5/)</span> Returns a string with the URL to the active reflector. Returns None if there is no reflector or if remote access is disabled.

<span class="ca">**Command Syntax Examples**</span>

```python
indigo.server.getReflectorURL()
>>> "https://myreflector.indigodomo.net/"
```

## Get Serial Ports { .ref-head-no-code }

Returns a dictionary representing all serial ports on the server machine. The key is the full path specification for the port (for use by PySerial) and the value is just the name of the port (for display purposes).

<span class="ca">**Command Syntax Examples**</span>

```python
indigo.server.getSerialPorts()
indigo.server.getSerialPorts(filter="indigo.ignoreBluetooth")
```

```python
ports = indigo.server.getSerialPorts(filter="indigo.ignoreBluetooth")
# iterate through the full paths
for posixPath in ports:
	print(posixPath)
# iterate through just the port name itself
for uiName in ports.iter():
	print(uiName)
# iterate through both
for posixPath, uiName in ports.iter():
	print(posixPath)
	print(uiName)
```

<span class="ca">**Parameters**</span>

| Parameter                           | Required | Type   | Description                                                                                                                       |
|-------------------------------------|----------|--------|-----------------------------------------------------------------------------------------------------------------------------------|
| `filter` | No       | string | currently there’s only one valid filter: "indigo.ignoreBluetooth" which will remove the "Bluetooth-PDA-Sync" option from the list |

## Get Time { .ref-head-no-code }

Returns a datetime object representing the server's current time.

<span class="ca">**Command Syntax Examples**</span>

`indigo.server.getTime()`

<span class="ca">**Parameters**</span>

None

## Get Web Server URL { .ref-head-no-code }

Returns a URL string that best represents the URL to the active Indigo Web Server. This is the order of which URL will be returned:

1. Reflector (`https://reflector.indigodomo.net`) if a reflector is configured.
1. Bonjour name (`http://MacName.local:PORT`) if it can be determined.
1. Localhost (`http://localhost:PORT`) if all else fails.

Note, there is no trailing slash. `PORT` is the port number of the server (for example, 8176).

<span class="ca">**Command Syntax Examples**</span>

`indigo.server.getWebServerURL()`

<span class="ca">**Parameters**</span>

None

## Log { .ref-head-no-code }

This tells IndigoServer to write a log entry with the specified text. The type in the log will be the name of the plugin. The examples below that refer to the logging package assume that you've done this somewhere before: `import logging`

<span class="ca">**Command Syntax Examples**</span>

```python
indigo.server.log("Info Text to log")
indigo.server.log("Info Text to log", type="myType")
indigo.server.log("Warning Text to log", level=logging.WARNING)
indigo.server.log("Error Text to log1", level=logging.ERROR)
indigo.server.log("Error Text to log2", isError=True)
```

<span class="ca">**Parameters**</span>

| Parameter                                | Required | Type    | Description                                                                                                                                                                                                                                                   |
|------------------------------------------|----------|---------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| <span class="nw">direct parameter</span> | Yes      | string  | this is the text that’s written to the log                                                                                                                                                                                                                    |
| `type`        | No       | string  | a string representing the type - if it’s not included and is run from a Server Plugin, the name of the plugin will automatically be used                                                                                                                      |
| `level`       | No       | integer | <span class="api-badge">[API v2.4](https://www.indigodomo.com/indigo/api_release_notes/2.4/)</span> the python logging level which determines both the type shown and the text color used.  (ex: using `level=logging.WARNING` will show orange text)                                                               |
| `isError`     | No       | boolean | if `True`, it will show up in red in the event log - default is `False` - if no `type` is included, the name of the plugin will automatically be used with " Error" appended |

## Remove All Delayed Actions { .ref-head-no-code }

This command will remove all delayed actions currently scheduled. It doesn’t take any parameters.

<span class="ca">**Command Syntax Examples**</span>

`indigo.server.removeAllDelayedActions()`

## Restart Plugin { .ref-head-no-code }

This command will tell the server to restart our plugin process. The message is printed to the event log, and if isError is true then it's logged as an error. This command can only be called from a plugin, and it refers to the plugin itself (not other plugins).

<span class="ca">**Command Syntax Examples**</span>

`indigo.server.restartPlugin("Restarting now for some reason", isError=True)`

## Save Plugin Preferences { .ref-head-no-code }

The Indigo server will save changes to plugin preferences automatically, and this command will cause the server to save plugin preferences immediately. It doesn’t take any parameters.

<span class="ca">**Command Syntax Examples**</span>

`indigo.server.savePluginPrefs()`

## Send Email { .ref-head-no-code }

This tells IndigoServer to send an email using the SMTP settings configured in the preferences "Email" tab.

<span class="ca">**Command Syntax Examples**</span>

```python
indigo.server.sendEmailTo("my.address@example.com")
indigo.server.sendEmailTo("my.address@example.com",
                          `subject="Subject of email", body="Body of email")
```

<span class="ca">**Parameters**</span>

| Parameter                                | Required | Type   | Description                                     |
|------------------------------------------|----------|--------|-------------------------------------------------|
| <span class="nw">direct parameter</span> | Yes      | string | a semicolon separated string of email addresses |
| `subject`     | No       | string | the subject of the email                        |
| `body`        | No       | string | the body of the email                           |

## Speak { .ref-head-no-code }

Speak a text string using the built-in speech synthesizer.

<span class="ca">**Command Syntax Examples**</span>

`indigo.server.speak("text to speak", waitUntilDone=True)`

<span class="ca">**Parameters**</span>

| Parameter                                  | Required | Type    | Description                                                                                                        |
|--------------------------------------------|----------|---------|--------------------------------------------------------------------------------------------------------------------|
| <span class="nw">direct parameter</span>   | Yes      | string  | the string to speak                                                                                                |
| `waitUntilDone` | No       | boolean | should the method call block until speaking is complete or should it just return immediately (queue up the speech) |

## Stop Plugin { .ref-head-no-code }

Tell the server to shut down our plugin process. Plugin will remain enabled but be in a stopped state. This command can only be called from a plugin, and it refers to the plugin itself (not all plugins).

<span class="ca">**Command Syntax Examples**</span>

`indigo.server.stopPlugin("Stopping now for some reason", isError=True)`

## Subscribe To Log Broadcasts { .ref-head-no-code }

Subscribes to all server event log broadcasts.

<span class="ca">**Command Syntax Examples**</span>

`indigo.server.subscribeToLogBroadcasts()`

<span class="ca">**Parameters**</span>

None

## Subscribe To Tag Changes { .ref-head-no-code }

<span class="api-badge">[API v3.9](https://www.indigodomo.com/indigo/api_release_notes/3.9/)</span> Asks the server to tell this plugin when the [tag library](#tag-library) changes. One subscription covers the whole library, since one library is shared by every object type.

<span class="ca">**Command Syntax Examples**</span>

`indigo.server.subscribeToTagChanges()`

<span class="ca">**Parameters**</span>

None

Call it once, in `startup()`. It delivers the `tag_created`, `tag_updated` and `tag_deleted` callbacks — see [Folder and Tag Methods](../../plugin-dev/reference/plugin-py/folder-and-tag-methods.md). Plugins only: calling it from a script or the interactive shell raises `ValueError`.

## Tag Library { #tag-library .ref-head-no-code }

<span class="api-badge">[API v3.9](https://www.indigodomo.com/indigo/api_release_notes/3.9/)</span> Tags are labels you can put on devices, variables, triggers, schedules, action groups, and control pages. They live in one library owned by the server, and these commands maintain that library. See [Tags](../../user/concepts/tags.md) for what tags are and how they differ from folders.

!!! info "Assigning Tags"
    To assign a tag that is already in the library to an Indigo object instance, use the `add_tag` and `remove_tag` commands in that object's own namespace — [`indigo.device.add_tag()`](devices/base-class.md#add-tag), [`indigo.variable.remove_tag()`](variables.md#remove-tag), and so on. 

### Reading The Library { #reading-the-library .ref-head-no-code }

The `indigo.server.tags` property is the whole library: a dictionary mapping every tag name to a dictionary of that tag's colors.

```python
indigo.server.tags
# {"kitchen": {"color": "4A90D9", "text_color": "082F53", "border_color": "1C65AB"}, ...}

# Both of these read the way you'd expect, since the library is a dictionary keyed by name:
if "kitchen" in indigo.server.tags:
	indigo.server.log(indigo.server.tags["kitchen"]["color"])
```

A tag's value is a dictionary with three colors in it, not a bare color string:

| Key                                        | Settable | Description                                                                             |
|--------------------------------------------|----------|-----------------------------------------------------------------------------------------|
| `color`        | Yes      | the color the user chose - the tag's background, and the only one that is stored         |
| `text_color`   | No       | the color to draw the tag's text in, derived from `color` by the server                  |
| `border_color` | No       | the color to draw the tag's border in, derived from `color` by the server                |

All three are six uppercase hex digits with no separators and no leading `#`, for example `"4A90D9"`. That is the same format the HTTP and WebSocket APIs use, so nothing in the stack converts between color representations.

!!! warning "The library is a copy"
    `indigo.server.tags` hands you a copy of the library, so changing it changes nothing on the
    server: `indigo.server.tags["kitchen"]["color"] = "FF8800"` runs without an error and the tag
    keeps its color. To change a tag, use [`update_tag()`](#update-tag), for example
    `indigo.server.update_tag("kitchen", new_color="FF8800")`.

!!! tip "Draw tags with `text_color` and `border_color`, don't compute your own"
    Only `color` is a choice; the other two are derived from it in the server, taking the tag's own
    hue darker or lighter. Publishing them is the whole reason they exist: every Indigo interface
    derives them with one shared implementation, so a plugin or a third-party client that reads
    them off the tag's dictionary draws a tag exactly the way Indigo does. Working out your own contrast
    against the background is how three interfaces end up disagreeing about the same tag. A border
    is optional: Indigo Touch for Web draws one in `border_color`, while the Mac client draws no
    border and uses only `color` and `text_color`.

Note that `indigo.server.tags` and an object's own `tags` property are different shapes on purpose. The library maps every name to a dictionary of colors; an object's `tags` is a plain read-only list of the names that object carries.

### Create Tag { #create-tag .ref-head-no-code }

Adds a tag to the library. It is not put on any object; use `add_tag` for that.

<span class="ca">**Command Syntax Examples**</span>

`indigo.server.create_tag("kitchen", "4A90D9")`

<span class="ca">**Parameters**</span>

| Parameter                                | Required | Type   | Description                                                                                    |
|------------------------------------------|----------|--------|------------------------------------------------------------------------------------------------|
| <span class="nw">direct parameter</span> | Yes      | string | the tag name - lowercase letters separated by single dashes                                     |
| <span class="nw">second parameter</span> | Yes      | string | the tag's color as six hex digits, no leading `#` (ex: `"4A90D9"`)                              |

Creating a tag that is already in the library raises `ValueError`.

### Delete Tag { #delete-tag .ref-head-no-code }

Removes a tag from the library, and from every object currently carrying it. This can't be undone.

<span class="ca">**Command Syntax Examples**</span>

`indigo.server.delete_tag("kitchen")`

<span class="ca">**Parameters**</span>

| Parameter                                | Required | Type   | Description                 |
|------------------------------------------|----------|--------|-----------------------------|
| <span class="nw">direct parameter</span> | Yes      | string | the tag name to delete      |

### Update Tag { #update-tag .ref-head-no-code }

Renames a tag, changes its color, or both. A rename carries the tag on every object that has it, so nothing loses its tag.

<span class="ca">**Command Syntax Examples**</span>

```python
indigo.server.update_tag("kitchen", new_tag="kitchen-area")
indigo.server.update_tag("kitchen", new_color="FF8800")
indigo.server.update_tag("kitchen", new_tag="kitchen-area", new_color="FF8800")
```

<span class="ca">**Parameters**</span>

| Parameter                                 | Required | Type   | Description                                                          |
|-------------------------------------------|----------|--------|----------------------------------------------------------------------|
| <span class="nw">direct parameter</span>  | Yes      | string | the tag name to change                                               |
| `new_tag`      | No       | string | the new name for the tag                                             |
| `new_color`    | No       | string | the new color as six hex digits, no leading `#`                      |

At least one of `new_tag` and `new_color` must be given - a call that asks for no change is reported as an error rather than ignored. Passing the tag's current name or current color is accepted and does nothing. Renaming a tag to a name that already belongs to a different tag raises.

Recoloring touches no objects at all, since the color belongs to the library entry rather than to the objects carrying the tag.

### Errors { #tag-library-errors .ref-head-no-code }

A malformed tag name or color raises [`indigo.utils.ValidationError`](utils.md#validationerror). Naming a tag that isn't in the library raises `ValueError`, as does creating one that already is.

## Wait Until Idle { .ref-head-no-code }

Wait (block) until server has completed event processing and command sending.

<span class="ca">**Command Syntax Examples**</span>

`indigo.server.waitUntilIdle()`

<span class="ca">**Parameters**</span>

None
