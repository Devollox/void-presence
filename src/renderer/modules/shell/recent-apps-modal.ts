const CLOSING_DURATION = 250

function openRecentAppsModal(): void {
	const modal = document.querySelector<HTMLElement>('#recent-apps-modal')
	if (!modal) return
	if (!modal.hidden || modal.hasAttribute('data-closing')) return

	modal.hidden = false
	document.body.setAttribute('data-modal-open', 'true')
}

function closeRecentAppsModal(): void {
	const modal = document.querySelector<HTMLElement>('#recent-apps-modal')
	if (!modal || modal.hidden || modal.hasAttribute('data-closing')) return

	modal.setAttribute('data-closing', '')

	setTimeout(() => {
		modal.hidden = true
		modal.removeAttribute('data-closing')
		document.body.removeAttribute('data-modal-open')
	}, CLOSING_DURATION)
}

export default function setupRecentAppsModal(): void {
	const modal = document.querySelector<HTMLElement>('#recent-apps-modal')
	const closeBtn = document.querySelector<HTMLButtonElement>('#recent-apps-modal-close')
	const backdrop = document.querySelector<HTMLElement>('#recent-apps-modal-backdrop')

	if (!modal || !closeBtn || !backdrop) return

	closeBtn.addEventListener('click', () => closeRecentAppsModal())
	backdrop.addEventListener('click', () => closeRecentAppsModal())

	document.addEventListener('keydown', event => {
		if (event.key !== 'Escape' || modal.hidden) return
		event.preventDefault()
		closeRecentAppsModal()
	})

	document.querySelectorAll<HTMLButtonElement>('#recent-app-button').forEach(btn => {
		btn.addEventListener('click', () => openRecentAppsModal())
	})
}
