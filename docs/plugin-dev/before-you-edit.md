# Before you edit an Indigo plugin

Read this before any change to a plugin, including a one-line fix. Each line links to the full
entry (symptom, cause, fix, how to detect) in [`gotchas.md`](gotchas.md) or a field-notes page.

## It is not plain Python

- `__file__` is not defined. Build paths from `self.pluginFolderPath`. → [gotcha](gotchas.md#__file__-is-not-defined)
- `indigo.Dict` (prefs, props, values dicts) has no `pop`, `popitem`, `setdefault` or `copy`, and
  nested reads are copies. → [missing methods](gotchas.md#indigodict-is-missing-four-dict-methods),
  [nested reads](gotchas.md#nested-reads-from-an-indigodict-are-copies)
- No Indigo API calls in `__init__`. Call `super().__init__()` there, and do not call `super()` in
  `startup` or `shutdown`. → [lifecycle](concepts/plugin-lifecycle.md)
- In `runConcurrentThread` use `self.sleep()`, never `time.sleep()`, and let `self.StopThread` end
  the loop. → [lifecycle](concepts/plugin-lifecycle.md)

## State writes

- Pass everything after `value` to `updateStateOnServer` by keyword. → [gotcha](gotchas.md#updatestateonserver-pass-everything-after-value-by-keyword)
- Every write moves `lastSuccessfulComm`, and most clear the error flag. In a refresh or health loop,
  skip unchanged values on devices you track as offline. A real reply from the device should
  still be written. → [gotcha](gotchas.md#every-state-write-moves-lastsuccessfulcomm-and-most-clear-the-error-flag)
- Remove display text with `uiValue=""`. Whether a later write clears it depends on the state
  type. → [gotcha](gotchas.md#display-text-uivalue-does-not-clear-itself)
- Adding a `<State>` to an existing device type needs `stateListOrDisplayStateIdChanged()` in
  `deviceStartComm`. → [gotcha](gotchas.md#new-states-do-not-reach-devices-that-already-exist)
- State ids have strict naming rules, and some names are reserved. → [devices](concepts/devices.md)

## Failures must stay visible

- `indigo.devices[id]` raises `KeyError` for "gone" and other exceptions for "lookup failed".
  Handle them separately. → [gotcha](gotchas.md#indigodevicesid-fails-in-two-different-ways)
- As general practice, do not return an empty result from an `except`. An empty answer and a
  failed lookup must look different to the caller.
- `getPlugin` never raises; check `isInstalled()`. → [gotcha](gotchas.md#getplugin-never-raises)
- `executeAction` reports a bad action id only with `waitUntilDone=True`. → [gotcha](gotchas.md#executeaction-only-reports-a-bad-action-id-when-it-waits)

## XML and code must agree

- Every `<CallbackMethod>`, list `method` and validation callback named in XML must exist as a
  method of the `Plugin` class, defined on it or inherited (a mixin, for example).
- Every state key written in code must be declared in `Devices.xml` or returned by your
  `getDeviceStateList()` override. → [devices](concepts/devices.md)
- ConfigUI value callbacks return `(indigo.Dict, indigo.Dict)`, never plain dicts. → [gotcha](gotchas.md#configui-value-callbacks-must-return-indigodict)
- `uiPath` is PascalCase with no spaces (the reserved value `hidden` is the exception).
  Separators need an `id`. → [actions](concepts/actions.md), [gotcha](gotchas.md#a-menu-separator-needs-an-id)
- Action return values: dict keys must be valid XML names, so never device ids. → [gotcha](gotchas.md#action-return-values-dict-keys-must-be-valid-xml-names)

## Checking your work

- A test fake must fail where Indigo fails, with the real signature. → [why the tests were green](gotchas.md#why-the-tests-were-green)
- When the docs and the server might differ, ask the server:
  `/usr/local/indigo/indigo-host -e "return indigo.Device.updateStateOnServer.__doc__"`.
- After deploying, reload the plugin (never kill its process), read the event log, and confirm the
  plugin does its job. → [gotcha](gotchas.md#reload-a-plugin-do-not-kill-its-process)
- Bump `PluginVersion` in `Info.plist` if the repo's CI checks for it.
