<!-- GENERATED from https://docs.indigodomo.com/2026.1/scripting/reference/action-groups/ by tools/refresh_canonical.py — DO NOT EDIT. Run the script to refresh. -->

# Action Groups

The following properties and commands are available with the Action Group object class.

## Class Properties { .ref-head-no-code }

| Property                                   | Type       | Writable | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|--------------------------------------------|------------|----------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `description`   | string     | Yes      | description of the action group                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `folderId`      | integer    | No       | unique ID of the folder this action group is in                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `id`            | integer    | No       | a unique id of the action group, assigned on creation by IndigoServer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `name`          | string     | Yes      | the unique name of the action group - no two action groups can have the same name                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `remoteDisplay` | boolean    | No       | `True` if this action group is shown in remote clients, `False` otherwise                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `sharedProps`   | dictionary | No       | <span class="api-badge">[API v2.3](https://www.indigodomo.com/indigo/api_release_notes/2.3/)</span> an `indigo.Dict()` representing the name/value pairs that are shared by all plugins. This is the property dictionary that you can edit via the Global Properties plugin, and your plugin may manage properties in this dictionary as well to add metadata to devices that your plugin can use for other purposes. Use `ag.replaceSharedPropsOnServer()` to update them (as with pluginProps, you should get copy first, update the copy, then set them back to that copy so you don't accidentally remove some other plugin's props). |
| `tags`          | list       | No       | <span class="api-badge">[API v3.9](https://www.indigodomo.com/indigo/api_release_notes/3.9/)</span> read-only list of the [tag](../../user/concepts/tags.md) names on this action group - use `add_tag()` and `remove_tag()` below to change it, and [`indigo.server.tags`](server-commands.md#tag-library) to look up a tag's colors |

## Commands (indigo.actionGroup.*) { .ref-head-no-code }

The commands in this section are common to all action groups regardless of type.

### Add Tag { .ref-head-no-code }

<span class="api-badge">[API v3.9](https://www.indigodomo.com/indigo/api_release_notes/3.9/)</span> Puts a [tag](../../user/concepts/tags.md) on the action group. The tag must already be in the server's [tag library](server-commands.md#tag-library) - this command assigns an existing tag rather than creating one. Create tags with [`indigo.server.create_tag()`](server-commands.md#create-tag).

<span class="ca">**Command Syntax Examples**</span>

`indigo.actionGroup.add_tag(123, "kitchen")`

<span class="ca">**Parameters**</span>

| Parameter                                | Required | Type    | Description                                            |
|------------------------------------------|----------|---------|--------------------------------------------------------|
| <span class="nw">direct parameter</span> | Yes      | integer | id or instance of the action group to tag                     |
| <span class="nw">second parameter</span> | Yes      | string  | the tag name, which must be in the tag library         |

Does nothing if the action group already has the tag. Raises if the tag isn't in the library.

The same pair of commands exists for every taggable object type: `indigo.device`, `indigo.variable`, `indigo.trigger`, `indigo.schedule`, `indigo.actionGroup`, and `indigo.controlPage`.

### Delete { .ref-head-no-code }

Delete the specified action group.

<span class="ca">**Command Syntax Examples**</span>

```python
indigo.actionGroup.delete(123)
```

<span class="ca">**Parameters**</span>

| Parameter        | Required | Type    | Description                                  |
|------------------|----------|---------|----------------------------------------------|
| direct parameter | Yes      | integer | id or instance of the action group to delete |

### Display In Remote UI { .ref-head-no-code }

This command will show or hide the action group in remote clients.

<span class="ca">**Command Syntax Examples**</span>

```python
indigo.actionGroup.displayInRemoteUI(123, value=True)
indigo.actionGroup.displayInRemoteUI(123, value=False)
```

<span class="ca">**Parameters**</span>

| Parameter                          | Required | Type    | Description                                           |
|------------------------------------|----------|---------|-------------------------------------------------------|
| direct parameter                   | Yes       | integer | id or instance of the action group                    |
| `value` | Yes      | boolean | `True` to show the action group or `False` to hide it |

### Duplicate { .ref-head-no-code }

Duplicate the specified action group. This method returns a copy of the new action group.

<span class="ca">**Command Syntax Examples**</span>

```python
indigo.actionGroup.duplicate(123, duplicateName="New Name")
```

<span class="ca">**Parameters**</span>

| Parameter                                  | Required | Type    | Description                                     |
|--------------------------------------------|----------|---------|-------------------------------------------------|
| direct parameter                           | Yes      | integer | id or instance of the action group to duplicate |
| `duplicateName` | No       | string  | name for the new action group           |

### Execute { .ref-head-no-code }

Execute the specified action group.

<span class="ca">**Command Syntax Examples**</span>

```python
indigo.actionGroup.execute(123, event_data=some_dict)
```

<span class="ca">**Parameters**</span>

| Parameter        | Required | Type    | Description                                                                                  |
|------------------|----------|---------|----------------------------------------------------------------------------------------------|
| direct parameter | Yes      | integer | id or instance of the action group to execute                                                |
| event_data       | No       | dict    | a dictionary instance that will get passed to all actions in the action group for processing |

A note on `event_data` - Indigo will automatically add a `source` key to your dictionary to represent where the action execution came from:

- "server" if it's something generated from the server itself (schedule execution, built-in trigger, etc.)
- "python" if it's something that comes through IPH that doesn't already have a source attached (scripts, plugins)
- "api-http" if it came from the HTTP API and there wasn't already an included "source"
- "api-websocket" if it came from the websocket API and there wasn't already an included "source"

However, if you include a `source` key in your `event_data`, we will not overwrite it, we'll just pass through whatever your value is.

### Get Dependencies { .ref-head-no-code }

Use this command to retrieve all the Indigo objects dependent on the action group. The command will return an `indigo.Dict` containing all the dependencies.

<span class="ca">**Command Syntax Examples**</span>

```python
indigo.actionGroup.getDependencies(123)
```

<span class="ca">**Parameters**</span>

| Parameter        | Required | Type    | Description                        |
|------------------|----------|---------|------------------------------------|
| direct parameter | Yes      | integer | id or instance of the action group |

### Move To Folder { .ref-head-no-code }

Use this command to move the action group to a different folder. You can get a list of folder IDs by using indigo.actionGroups.folders, which will return a dictionary. The key to the dictionary is the ID, the value is the folder name.

<span class="ca">**Command Syntax Examples**</span>

```python
indigo.actionGroup.moveToFolder(123, value=987)
```

<span class="ca">**Parameters**</span>

| Parameter                          | Required | Type    | Description                                              |
|------------------------------------|----------|---------|----------------------------------------------------------|
| direct parameter                   | Yes      | integer | id or instance of the action group                       |
| `value` | Yes      | integer | id or instance of the folder to move the action group to |

### Remove Tag { .ref-head-no-code }

<span class="api-badge">[API v3.9](https://www.indigodomo.com/indigo/api_release_notes/3.9/)</span> Takes a [tag](../../user/concepts/tags.md) off the action group. The tag stays in the server's [tag library](server-commands.md#tag-library) and on any other object carrying it.

<span class="ca">**Command Syntax Examples**</span>

`indigo.actionGroup.remove_tag(123, "kitchen")`

<span class="ca">**Parameters**</span>

| Parameter                                | Required | Type    | Description                                            |
|------------------------------------------|----------|---------|--------------------------------------------------------|
| <span class="nw">direct parameter</span> | Yes      | integer | id or instance of the action group to untag                   |
| <span class="nw">second parameter</span> | Yes      | string  | the tag name to remove                                 |

Does nothing if the action group doesn't have the tag.
