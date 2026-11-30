const listRoles = ["AXTable", "AXOutline"]
const textRoles = ["AXTextArea", "AXTextField"]

module.exports = {
	bindings: {
		speak: { pressed: speakPosition, message: "Speak position" }
	},
	defaultHotkeys: { speak: [["ctrl", "shift"], "p"] }
}

// hs.speech.announce() is silent for background apps like Hammerspoon, so VoiceOver users hear text through VoiceOver's AppleScript instead.
function speak(text) {
	if (hs.speech.isVoiceOverRunning) {
		const escaped = text.replace(/\\/g, "\\\\").replace(/"/g, "\\\"")
		hs.osascript.applescript(`tell application "VoiceOver" to output "${escaped}"`)
		return
	}
	hs.speech.speak(text)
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

function speakTextPosition(element) {
	const total = element.attributeValue("AXNumberOfCharacters")
	const caret = element.attributeValue("AXSelectedTextRange")?.location
	if (caret === undefined) return
	speak(`${percent(caret, total)} percent (Character ${caret} of ${total})`)
}

function speakPosition() {
	const element = hs.ax.focusedElement()
	if (!element) return
	if (listRoles.includes(element.role)) speakListPosition(element)
	else if (textRoles.includes(element.role)) speakTextPosition(element)
}
