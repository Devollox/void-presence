import { t } from 'i18next'
import { LogEntry, RichPresencePayload } from '../../../types/types'

function getLogsViewList(): HTMLElement | null {
	return document.getElementById('logs-view-list') as HTMLElement | null
}

function getLogsCounter(): HTMLElement | null {
	return document.getElementById('logs-counter') as HTMLElement | null
}

let currentPresenceRpcStatus = 'RPC_DISABLED'
let currentCustomStatus = 'CUSTOM_STATUS_DISABLED'

function mapRpcStatusToTooltipState(status: string): 'active' | 'warn' | 'error' | 'idle' {
	switch (status) {
		case 'RPC_ACTIVE':
			return 'active'
		case 'RPC_CONNECTING':
		case 'RPC_SEARCHING_DISCORD':
		case 'RPC_RESTARTING':
			return 'warn'
		case 'RPC_DISCONNECTED':
		case 'RPC_NO_CLIENT_ID':
			return 'error'
		default:
			return 'idle'
	}
}

function mapCustomStatusToTooltipState(status: string): 'active' | 'warn' | 'error' | 'idle' {
	switch (status) {
		case 'CUSTOM_STATUS_READY':
			return 'active'
		case 'CUSTOM_STATUS_RESTART':
		case 'CUSTOM_STATUS_CONNECTING':
		case 'CUSTOM_STATUS_SEARCHING_DISCORD':
			return 'warn'
		default:
			return 'idle'
	}
}

function getPresenceTooltipText(status: string): string {
	switch (status) {
		case 'RPC_ACTIVE':
			return t('presenceState.presenceIsBroadcasting')
		case 'RPC_CONNECTING':
			return t('presenceState.attachingRichPresence')
		case 'RPC_SEARCHING_DISCORD':
			return t('presenceState.lookingForDiscordProcess')
		case 'RPC_RESTARTING':
			return t('presenceState.customStatusRestarting')
		case 'RPC_DISCONNECTED':
			return t('presenceState.lostConnectionToDiscord')
		case 'RPC_NO_CLIENT_ID':
			return t('presenceState.noClientId')
		case 'RPC_DISABLED':
			return t('presenceState.waitingToStart')
		default:
			return t('statusDotTooltip.statusUnknown')
	}
}

function getCustomStatusTooltipText(status: string): string {
	switch (status) {
		case 'CUSTOM_STATUS_READY':
			return t('customStatus.ready')
		case 'CUSTOM_STATUS_CONNECTING':
			return t('presenceState.updatingDiscordStatus')
		case 'CUSTOM_STATUS_RESTART':
			return t('presenceState.customStatusRestarting')
		case 'CUSTOM_STATUS_SEARCHING_DISCORD':
			return t('presenceState.lookingForDiscordProcess')
		case 'CUSTOM_STATUS_DISABLED':
			return t('presenceState.waitingToStart')
		default:
			return t('statusDotTooltip.statusUnknown')
	}
}

function updateStatusDotTooltipRows(): void {
	const presenceDot = document.getElementById('sdt-presence-dot')
	const presenceText = document.getElementById('sdt-presence-text')
	const customDot = document.getElementById('sdt-custom-dot')
	const customText = document.getElementById('sdt-custom-text')

	if (presenceDot) presenceDot.dataset.state = mapRpcStatusToTooltipState(currentPresenceRpcStatus)
	if (presenceText) presenceText.textContent = getPresenceTooltipText(currentPresenceRpcStatus)

	if (customDot) customDot.dataset.state = mapCustomStatusToTooltipState(currentCustomStatus)
	if (customText) customText.textContent = getCustomStatusTooltipText(currentCustomStatus)

	const btn = document.querySelector<HTMLElement>('.nav-status-indicator-btn')
	if (btn) {
		const presLabel = t('statusDotTooltip.presenceLabel')
		const custLabel = t('statusDotTooltip.customLabel')
		const pText = getPresenceTooltipText(currentPresenceRpcStatus)
		const cText = getCustomStatusTooltipText(currentCustomStatus)
		btn.setAttribute('aria-label', `${presLabel}: ${pText}. ${custLabel}: ${cText}`)
	}
}

export function setupStatusDotTooltip(): void {
	const tooltipEl = document.getElementById('status-dot-tooltip') as HTMLElement | null
	const btn = document.querySelector<HTMLElement>('.nav-status-indicator-btn')

	if (!tooltipEl || !btn) return

	let hideTimer: number | null = null
	let hoverVisible = false
	let focusVisible = false

	const isMouseDevice = (): boolean =>
		window.matchMedia('(any-hover: hover) and (any-pointer: fine)').matches

	const positionTooltip = (): void => {
		const btnRect = btn.getBoundingClientRect()
		const tipRect = tooltipEl.getBoundingClientRect()
		const gap = 8
		const padding = 8

		let top = btnRect.bottom + gap
		let left = btnRect.left + (btnRect.width - tipRect.width) / 2

		if (top + tipRect.height > window.innerHeight - padding) {
			top = btnRect.top - tipRect.height - gap
		}

		left = Math.max(padding, Math.min(left, window.innerWidth - tipRect.width - padding))

		tooltipEl.style.top = `${Math.round(top)}px`
		tooltipEl.style.left = `${Math.round(left)}px`
	}

	const showTooltip = (): void => {
		if (hideTimer !== null) {
			window.clearTimeout(hideTimer)
			hideTimer = null
		}
		updateStatusDotTooltipRows()
		tooltipEl.setAttribute('data-visible', 'true')
		tooltipEl.removeAttribute('aria-hidden')
		requestAnimationFrame(positionTooltip)
	}

	const hideTooltip = (): void => {
		hoverVisible = false
		focusVisible = false
		if (hideTimer !== null) window.clearTimeout(hideTimer)
		hideTimer = window.setTimeout(() => {
			tooltipEl.removeAttribute('data-visible')
			tooltipEl.setAttribute('aria-hidden', 'true')
		}, 120)
	}

	const refreshVisibility = (): void => {
		if (hoverVisible || focusVisible) {
			showTooltip()
		} else {
			hideTooltip()
		}
	}

	btn.addEventListener('mouseenter', () => {
		if (!isMouseDevice()) return
		hoverVisible = true
		refreshVisibility()
	})

	btn.addEventListener('mouseleave', () => {
		hoverVisible = false
		refreshVisibility()
	})

	tooltipEl.addEventListener('mouseenter', () => {
		if (!isMouseDevice()) return
		if (hideTimer !== null) {
			window.clearTimeout(hideTimer)
			hideTimer = null
		}
	})

	tooltipEl.addEventListener('mouseleave', () => {
		if (!isMouseDevice()) return
		hoverVisible = false
		refreshVisibility()
	})

	btn.addEventListener('focus', () => {
		focusVisible = true
		refreshVisibility()
	})

	btn.addEventListener('blur', () => {
		focusVisible = false
		refreshVisibility()
	})

	document.addEventListener('keydown', (e: KeyboardEvent) => {
		if (e.key === 'Escape' && (hoverVisible || focusVisible)) {
			hoverVisible = false
			focusVisible = false
			refreshVisibility()
		}
	})

	updateStatusDotTooltipRows()

	document.addEventListener('language-changed', () => {
		updateStatusDotTooltipRows()
		updateLogsCounter()

		if (getLogsViewList()) {
			getLogsViewList()!
				.querySelectorAll<HTMLElement>('.log-item')
				.forEach(item => {
					const rawType = item.dataset.logType
					const time = item.dataset.logTime
					const i18nKey = item.dataset.logI18nKey
					const i18nArgsRaw = item.dataset.logI18nArgs
					const rawText = item.dataset.logRawText

					const meta = item.querySelector<HTMLElement>('.log-item-meta')
					const msg = item.querySelector<HTMLElement>('.log-item-message')
					if (!meta || !time) return

					const type = rawType === 'null' ? null : (rawType as LogBadgeType)
					meta.textContent = `${getLogLevelText(type)} · ${time}`

					if (msg && i18nKey) {
						const args = i18nArgsRaw ? (JSON.parse(i18nArgsRaw) as Record<string, string>) : {}
						renderLogMessage(msg, t(i18nKey, args))
					} else if (msg && rawText) {
						renderLogMessage(msg, rawText)
					}
				})
		}
	})
}

const maxLogs = 120

type LogBadgeType = 'error' | 'success' | 'warn' | null
type ConnectionState = 'idle' | 'online' | 'syncing' | 'offline'

let activityStartMs: number | null = null
let uptimeTimer: number | null = null
let lastErrorItem: HTMLElement | null = null
let lastDownloadItem: HTMLElement | null = null
let currentConnectionState: ConnectionState = 'offline'

function getStatusTextMap(): Record<string, { title: string; second: string; value: string }> {
	return {
		IDLE: {
			title: t('presenceState.idle'),
			second: t('presenceState.waitingToStart'),
			value: '–',
		},
		CONNECTING: {
			title: t('presenceState.idle'),
			second: t('presenceState.updatingDiscordStatus'),
			value: '–',
		},
		RESTARTING: {
			title: t('presenceState.idle'),
			second: t('presenceState.customStatusRestarting'),
			value: '–',
		},
		SEARCHING: {
			title: t('presenceState.idle'),
			second: t('presenceState.lookingForDiscordProcess'),
			value: '–',
		},
		DISABLED: {
			title: t('presenceState.idle'),
			second: t('presenceState.waitingToStart'),
			value: '–',
		},
	}
}

function containsTranslatedText(rawText: string, key: string): boolean {
	const translated = t(key)

	return translated !== key && translated.trim().length > 0 && rawText.includes(translated)
}

function isCustomStatusErrorMessage(rawText: string): boolean {
	return [
		'customStatus.rateLimitLog',
		'customStatus.apiErrorLog',
		'customStatus.applyErrorLog',
	].some(key => containsTranslatedText(rawText, key))
}

function getLogBadgeType(rawText: string, level: string): LogBadgeType {
	const normalizedLevel = level.trim().toLowerCase()

	if (normalizedLevel === 'error') {
		return 'error'
	}

	if (normalizedLevel === 'success') {
		return 'success'
	}

	if (normalizedLevel === 'warn' || normalizedLevel === 'warning') {
		return 'warn'
	}

	if (
		isCustomStatusErrorMessage(rawText) ||
		containsTranslatedText(rawText, 'lostConnectionToDiscord') ||
		/\berror\b/i.test(rawText) ||
		/fails because/i.test(rawText) ||
		/\blost connection\b/i.test(rawText)
	) {
		return 'error'
	}

	return null
}

function getLogLevelText(type: LogBadgeType): string {
	switch (type) {
		case 'error':
			return t('logLevel.error')
		case 'success':
			return t('logLevel.success')
		case 'warn':
			return t('logLevel.warn')
		default:
			return t('logLevel.info')
	}
}

function getLogsBadgeTargets(): HTMLElement[] {
	return Array.from(
		document.querySelectorAll<HTMLElement>(
			'.desktop-tab[data-page="logs"], .sidebar-item[data-page="logs"]'
		)
	)
}

function ensureLogsBadge(element: HTMLElement): void {
	let wrap = element.querySelector<HTMLElement>('.sidebar-item-dot-wrap')

	if (!wrap) {
		wrap = document.createElement('span')
		wrap.className = 'sidebar-item-dot-wrap'
		wrap.setAttribute('aria-hidden', 'true')
	}

	if (wrap.parentElement !== element) {
		element.appendChild(wrap)
	}

	if (!wrap.querySelector('.sidebar-item-dot')) {
		const dot = document.createElement('span')
		dot.className = 'sidebar-item-dot'
		wrap.appendChild(dot)
	}
}

function initializeLogsBadges(): void {
	getLogsBadgeTargets().forEach(element => {
		ensureLogsBadge(element)

		element.classList.remove(
			'sidebar-nav-item-error',
			'sidebar-nav-item-success',
			'sidebar-nav-item-warn'
		)

		if (currentConnectionState === 'online' || currentConnectionState === 'idle') {
			delete element.dataset.badge
			return
		}

		element.dataset.badge = currentConnectionState === 'syncing' ? 'warn' : 'error'
	})
}

function ensureLogsBadgeElements(): void {
	getLogsBadgeTargets().forEach(element => {
		ensureLogsBadge(element)
	})
}

function updateLogsCounter(): void {
	const list = getLogsViewList()
	const counter = getLogsCounter()
	if (counter && list) {
		counter.textContent = `${list.children.length} ${t('ui.entries')}`
	}
}

function renderLogMessage(element: HTMLElement, rawText: string): void {
	element.textContent = ''

	rawText.split('\n').forEach(line => {
		const lineElement = document.createElement('div')
		lineElement.textContent = line
		element.appendChild(lineElement)
	})
}

function applyLogType(item: HTMLElement, type: LogBadgeType): void {
	item.classList.remove('log-error', 'log-success', 'log-warn')

	if (type) {
		item.classList.add(`log-${type}`)
	}

	const dot = item.querySelector<HTMLElement>('.log-level-dot')

	if (dot) {
		dot.classList.remove('dot-error', 'dot-success', 'dot-warn')

		if (type) {
			dot.classList.add(`dot-${type}`)
		}
	}
}

export function clearLogsView(): void {
	const list = getLogsViewList()
	const counter = getLogsCounter()
	if (list) list.innerHTML = ''
	if (counter) counter.textContent = '0' + t('ui.entries')

	lastErrorItem = null
	lastDownloadItem = null
}

export function downloadLogsFromView(): void {
	if (!getLogsViewList()) return

	const lines: string[] = []
	const logsViewList = getLogsViewList()!

	logsViewList.querySelectorAll('.log-item').forEach(item => {
		const meta = item.querySelector<HTMLElement>('.log-item-meta')
		const msg = item.querySelector<HTMLElement>('.log-item-message')
		const metaText = meta?.textContent?.trim() || ''
		const msgLines: string[] = []

		if (msg) {
			msg.querySelectorAll('div').forEach(lineElement => {
				const text = lineElement.textContent || ''

				if (text.trim().length > 0) {
					msgLines.push(text)
				}
			})
		}

		const msgText = msgLines.join(' | ')
		const full = metaText ? `${metaText} :: ${msgText}` : msgText

		if (full.trim().length > 0) {
			lines.push(full)
		}
	})

	if (!lines.length) return

	const blob = new Blob([lines.join('\n')], {
		type: 'text/plain;charset=utf-8',
	})

	const url = URL.createObjectURL(blob)
	const anchor = document.createElement('a')

	anchor.href = url
	anchor.download = 'void-presence-logs.txt'

	document.body.appendChild(anchor)
	anchor.click()
	anchor.remove()

	window.setTimeout(() => {
		URL.revokeObjectURL(url)
	}, 1000)
}

function updateExistingLogItem(
	item: HTMLElement | null,
	rawText: string,
	level: string,
	time: string
): boolean {
	if (!item || !getLogsViewList()?.contains(item)) {
		return false
	}

	const msgElement = item.querySelector<HTMLElement>('.log-item-message')
	const metaElement = item.querySelector<HTMLElement>('.log-item-meta')

	if (!msgElement || !metaElement) {
		return false
	}

	const type = getLogBadgeType(rawText, level)

	renderLogMessage(msgElement, rawText)
	applyLogType(item, type)

	metaElement.textContent = `${getLogLevelText(type)} · ${time}`

	return true
}

export function appendLog(entry: LogEntry | string): void {
	const logsViewList = getLogsViewList()
	if (!logsViewList) return

	ensureLogsBadgeElements()

	const entryLevel =
		typeof entry === 'string'
			? 'info'
			: ((entry.level || entry.type || 'info') as string).toLowerCase()
	if (entryLevel === 'error' || entryLevel === 'warn') {
		getLogsBadgeTargets().forEach(element => {
			ensureLogsBadge(element)
			if (!element.dataset.badge || element.dataset.badge !== 'error') {
				element.dataset.badge = entryLevel === 'error' ? 'error' : 'warn'
			}
		})
	}

	const now = new Date()
	const time = [now.getHours(), now.getMinutes(), now.getSeconds()]
		.map(value => String(value).padStart(2, '0'))
		.join(':')

	const obj = typeof entry === 'string' ? ({} as LogEntry) : entry
	const level = (obj.level || obj.type || 'info').toLowerCase()
	const i18nKey = obj.i18nKey
	const i18nArgs = obj.i18nArgs

	const rawText = i18nKey
		? t(i18nKey, i18nArgs ?? {})
		: obj.message ||
			obj.text ||
			obj.error ||
			(typeof entry === 'string' ? entry : JSON.stringify(entry))

	const downloadText = t('update.downloadingLog')
	const isDownloadProgress =
		downloadText !== 'updateDownloadingLog' &&
		downloadText.trim().length > 0 &&
		rawText.startsWith(downloadText)

	const isCustomStatusError = isCustomStatusErrorMessage(rawText)

	if (isDownloadProgress) {
		if (updateExistingLogItem(lastDownloadItem, rawText, level, time)) {
			return
		}

		lastDownloadItem = null
	} else {
		lastDownloadItem = null
	}

	if (isCustomStatusError) {
		if (updateExistingLogItem(lastErrorItem, rawText, level, time)) {
			return
		}

		lastErrorItem = null
	}

	const type = getLogBadgeType(rawText, level)
	const item = document.createElement('div')
	const dot = document.createElement('span')
	const body = document.createElement('div')
	const msg = document.createElement('div')
	const meta = document.createElement('div')

	item.className = 'log-item'
	dot.className = 'log-level-dot'
	msg.className = 'log-item-message'
	meta.className = 'log-item-meta'

	item.dataset.logType = type ?? 'null'
	item.dataset.logTime = time
	if (i18nKey) {
		item.dataset.logI18nKey = i18nKey
		if (i18nArgs) item.dataset.logI18nArgs = JSON.stringify(i18nArgs)
	} else {
		item.dataset.logRawText = rawText
	}

	renderLogMessage(msg, rawText)

	meta.textContent = `${getLogLevelText(type)} · ${time}`

	body.appendChild(msg)
	body.appendChild(meta)

	item.appendChild(dot)
	item.appendChild(body)

	applyLogType(item, type)

	if (isCustomStatusError) {
		lastErrorItem = item
	}

	if (isDownloadProgress) {
		lastDownloadItem = item
	}

	logsViewList.insertBefore(item, logsViewList.firstChild)

	while (logsViewList.children.length > maxLogs) {
		const lastItem = logsViewList.lastElementChild

		if (!lastItem) break

		if (lastItem === lastErrorItem) {
			lastErrorItem = null
		}

		if (lastItem === lastDownloadItem) {
			lastDownloadItem = null
		}

		lastItem.remove()
	}

	updateLogsCounter()
}

if (window.electronAPI?.onLogMessage) {
	window.electronAPI.onLogMessage(entry => {
		appendLog(entry)
	})
}

if (window.electronAPI?.onLogsDownload) {
	window.electronAPI.onLogsDownload(() => {
		downloadLogsFromView()
	})
}

if (window.electronAPI?.onLogsClear) {
	window.electronAPI.onLogsClear(() => {
		clearLogsView()
	})
}

function mapStatusToText(status: string): { chip: string; sub: string } {
	switch (status) {
		case 'RPC_DISABLED':
			return { chip: t('presenceState.idle'), sub: t('presenceState.waitingToStart') }
		case 'RPC_SEARCHING_DISCORD':
			return {
				chip: t('presenceState.searching'),
				sub: t('presenceState.lookingForDiscordProcess'),
			}
		case 'RPC_CONNECTING':
			return { chip: t('presenceState.connecting'), sub: t('presenceState.attachingRichPresence') }
		case 'RPC_ACTIVE':
			return { chip: t('presenceState.active'), sub: t('presenceState.presenceIsBroadcasting') }
		case 'RPC_RESTARTING':
			return { chip: t('presenceState.restarting'), sub: t('presenceState.customStatusRestarting') }
		case 'RPC_DISCONNECTED':
			return {
				chip: t('presenceState.disconnected'),
				sub: t('presenceState.lostConnectionToDiscord'),
			}
		case 'RPC_NO_CLIENT_ID':
			return { chip: t('presenceState.noClient'), sub: t('presenceState.noClientId') }
		default:
			return { chip: t('presenceState.unknown'), sub: status || '' }
	}
}

function mapStatusCustomToText(status: string): {
	chip: string
	sub: string
} {
	switch (status) {
		case 'CUSTOM_STATUS_DISABLED':
			return { chip: t('presenceState.idle'), sub: t('presenceState.waitingToStart') }
		case 'CUSTOM_STATUS_CONNECTING':
			return { chip: t('presenceState.connecting'), sub: t('presenceState.updatingDiscordStatus') }
		case 'CUSTOM_STATUS_RESTART':
			return { chip: t('presenceState.restarting'), sub: t('presenceState.customStatusRestarting') }
		case 'CUSTOM_STATUS_READY':
			return { chip: t('presenceState.active'), sub: t('presenceState.active') }
		case 'CUSTOM_STATUS_SEARCHING_DISCORD':
			return {
				chip: t('presenceState.searching'),
				sub: t('presenceState.lookingForDiscordProcess'),
			}
		default:
			return { chip: t('presenceState.unknown'), sub: status || '' }
	}
}

export function updateTopStatusIndicator(status: string): void {
	const indicator = document.getElementById('connection-status') as HTMLElement | null

	const { chip, sub } = mapStatusToText(status)
	const tooltipText = sub || chip

	switch (status) {
		case 'RPC_ACTIVE':
			currentConnectionState = 'online'
			break
		case 'RPC_CONNECTING':
		case 'RPC_SEARCHING_DISCORD':
		case 'RPC_RESTARTING':
			currentConnectionState = 'syncing'
			break
		case 'RPC_DISCONNECTED':
		case 'RPC_NO_CLIENT_ID':
			currentConnectionState = 'offline'
			break
		default:
			currentConnectionState = 'idle'
			break
	}

	if (indicator) {
		indicator.dataset.status = currentConnectionState
		indicator.setAttribute('aria-label', tooltipText)
	}

	currentPresenceRpcStatus = status
	updateStatusDotTooltipRows()

	initializeLogsBadges()
}

function stopUptimeTimer(): void {
	const infoUptime = document.getElementById('info-uptime') as HTMLElement | null

	if (uptimeTimer !== null) {
		window.clearInterval(uptimeTimer)
		uptimeTimer = null
	}

	if (infoUptime) {
		infoUptime.textContent = '–'
	}
}

export function updateInfo(payload: RichPresencePayload | null): void {
	const title = document.getElementById('activity-title') as HTMLElement | null
	const sub = document.getElementById('activity-sub') as HTMLElement | null
	const infoButtons = document.getElementById('info-buttons') as HTMLElement | null
	const infoObject = document.getElementById('info-object') as HTMLElement | null
	const infoDetails = document.getElementById('info-details') as HTMLElement | null
	const infoStatus = document.getElementById('info-status') as HTMLElement | null

	if (!infoButtons || !infoObject || !infoDetails || !infoStatus) {
		return
	}

	if (!payload) {
		if (title) title.textContent = t('presenceState.idle')
		if (sub) sub.textContent = t('presenceState.waitingForDiscord')
		infoButtons.textContent = '–'
		infoObject.textContent = '–'
		infoDetails.textContent = '–'
		infoStatus.textContent = t('presenceState.waitingToStart')

		activityStartMs = null
		stopUptimeTimer()

		return
	}

	if (title) title.textContent = payload.details || t('presenceState.richPresence')
	if (sub) sub.textContent = payload.state || ''

	const buttonsText =
		payload.buttons && payload.buttons.length
			? payload.buttons.map(button => button.label).join(' - ')
			: t('presenceState.none')

	infoButtons.textContent = buttonsText
	infoObject.textContent = payload.details || '–'
	infoDetails.textContent = payload.state || '–'
	infoStatus.textContent = t('presenceState.active')

	if (activityStartMs === null) {
		activityStartMs = Date.now()
	}
}

export function updateStatus(status: string): void {
	const chip = document.querySelector<HTMLElement>('.status-chip span')
	const subLabel = document.getElementById('activity-sub') as HTMLElement | null

	const mapped = mapStatusToText(status)

	if (chip) {
		chip.textContent = mapped.chip
	}

	if (subLabel) {
		subLabel.textContent = mapped.sub
	}

	updateTopStatusIndicator(status)

	if (status !== 'RPC_ACTIVE') {
		activityStartMs = null
		stopUptimeTimer()
	}
}

export function updateStatusStatus(status: string): void {
	const chip = document.querySelector<HTMLElement>('.status-chip-status span')
	const dot = document.querySelector<HTMLElement>('.status-dot-status')
	const textElement = document.getElementById('status-page-info-status') as HTMLElement | null
	const infoText = document.getElementById('status-page-info-text') as HTMLElement | null

	const mapped = mapStatusCustomToText(status)

	if (chip) {
		chip.textContent = mapped.chip
	}

	if (textElement) {
		textElement.textContent = mapped.sub
	}

	if (dot) {
		if (status === 'CUSTOM_STATUS_READY') {
			dot.dataset.state = 'active'
		} else if (status === 'CUSTOM_STATUS_RESTART') {
			dot.dataset.state = 'warn'
		} else {
			dot.dataset.state = 'idle'
		}
	}

	if (status === 'CUSTOM_STATUS_DISABLED' && infoText) {
		infoText.textContent = '–'
	}

	currentCustomStatus = status
	updateStatusDotTooltipRows()
}

export function updateStatusText(text: string | null): void {
	if (!text) return

	const element = document.getElementById('status-page-info-text') as HTMLElement | null
	const titleBlock = document.getElementById(
		'status-page-info-text-title-block'
	) as HTMLElement | null
	const secondBlock = document.getElementById(
		'status-page-info-text-second-block'
	) as HTMLElement | null

	const mapped = getStatusTextMap()[text]

	if (mapped) {
		if (titleBlock) titleBlock.textContent = mapped.title
		if (secondBlock) secondBlock.textContent = mapped.second
		return
	}

	if (titleBlock) titleBlock.textContent = t('ui.statusSettings')
	if (secondBlock) secondBlock.textContent = text
	if (element) element.textContent = text
}

updateTopStatusIndicator('RPC_DISABLED')
