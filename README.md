# Position-Info

This is a simple [Hammerspoon 2](https://www.hammerspoon.org/2/) Spoon that lets you check your position in text fields and tables/lists.

## Installation

Add the following line to your `init.js`:

```js
hs.spoons.use("PositionInfo", { source: "trypsynth/Position-Info", hotkeys: "default" })
```

and reload your configuration. After this, control+shift+p will report your position when on a table or text field. If VoiceOver is running, your position is spoken through VoiceOver. If not, it's spoken with the system voice.

Hammerspoon 2 needs Accessibility permission, and permission to control System Events, for this Spoon to work.

To use a different hotkey, pass your own instead of `"default"`:

```js
hs.spoons.use("PositionInfo", { source: "trypsynth/Position-Info", hotkeys: { speak: [["cmd", "alt"], "p"] } })
```

## Credits

* Mikolaj Holysz, for helping me with the code for getting your current position in a table.
