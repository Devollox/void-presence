import { closeOverlay, getTopOpenOverlay } from './overlay-utils'

const OVERLAY_IDS = [
	'config-details-overlay',
	'status-details-overlay',
	'status-import-overlay',
	'status-upload-confirm-overlay',
	'update-overlay',
	'import-overlay',
]

function closeById(id: string): void {
	const overlay = document.getElementById(id)
	if (!(overlay instanceof HTMLElement)) return

	if (id === 'import-overlay') {
		const input = document.getElementById('import-file-input') as HTMLInputElement | null
		closeOverlay(overlay, () => {
			if (input) input.value = ''
		})
	} else if (id === 'status-import-overlay') {
		const input = document.getElementById('status-import-file-input') as HTMLInputElement | null
		closeOverlay(overlay, () => {
			if (input) input.value = ''
		})
	} else {
		closeOverlay(overlay)
	}
}

document.addEventListener('keydown', event => {
	if (event.key !== 'Escape') return

	const tag = (document.activeElement?.tagName ?? '').toUpperCase()
	if (tag === 'INPUT' || tag === 'TEXTAREA') return

	const top = getTopOpenOverlay(OVERLAY_IDS)
	if (!top) return

	event.preventDefault()
	closeById(top.id)
})

document.addEventListener('click', event => {
	const backdrop = (event.target as HTMLElement).closest<HTMLElement>('[data-backdrop-for]')
	if (!backdrop) return
	const targetId = backdrop.dataset.backdropFor
	if (!targetId) return
	closeById(targetId)
})
