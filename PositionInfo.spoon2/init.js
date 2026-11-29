const listRoles = ["AXTable", "AXOutline"]
const textRoles = ["AXTextArea", "AXTextField"]
const selectedTextRangeScript = `tell application "System Events" to tell (first process whose frontmost is true) to get value of attribute "AXSelectedTextRange" of (value of attribute "AXFocusedUIElement")`

module.exports = {
	bindings: {
		speak: { pressed: speakPosition, message: "Speak position" }
	},
	defaultHotkeys: { speak: [["ctrl", "shift"], "p"] }
}

function speak(text) {
	if (hs.application.matchingName("VoiceOver")) {
		const escaped = text.replace(/\\/g, "\\\\").replace(/"/g, "\\\"")
		hs.osascript.applescript(`tell application "VoiceOver" to output "${escaped}"`)
		return
	}
	hs.task.runAsync("/usr/bin/say", [text])
}

function percent(part, total) {
	return total ? Math.round(part / total * 100) : 0
}

function speakListPosition(element) {
	const selectedRows = element.attributeValue("AXSelectedRows")
	if (!selectedRows?.length) return
	const current = selectedRows[0].attributeValue("AXIndex") + 1
	const total = element.attributeValue("AXRows").length
	speak(`${percent(current, total)}% (item ${current} of ${total}).`)
}

// hs.ax can't bridge AXSelectedTextRange (a CFRange) to JavaScript yet, so ask System Events, which returns a 1-based [start, end].
function speakTextPosition(element) {
	const total = element.attributeValue("AXNumberOfCharacters")
	hs.osascript.applescript(selectedTextRangeScript).then(({ success, result }) => {
		if (!success) return
		const caret = result[0] - 1
		speak(`${percent(caret, total)} percent (Character ${caret} of ${total})`)
	})
}

function speakPosition() {
	const element = hs.ax.focusedElement()
	if (!element) return
	if (listRoles.includes(element.role)) speakListPosition(element)
	else if (textRoles.includes(element.role)) speakTextPosition(element)
}
