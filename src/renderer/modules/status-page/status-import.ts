import { CustomStatusItem, StoredStatusProfile } from '../../../types/types'
import { closeOverlay, isOverlayOpen, openOverlay } from '../shell/overlay-utils'
import { renderStatusProfiles } from './status-render'
import { getStatusProfiles, setStatusProfiles } from './status-storage'

export function setupStatusImportOverlay(): void {
	const overlay = document.getElementById('status-import-overlay') as HTMLElement | null
	const closeBtn = document.getElementById('status-import-close-btn') as HTMLButtonElement | null
	const fileInput = document.getElementById('status-import-file-input') as HTMLInputElement | null
	const backdrop = document.getElementById('status-import-backdrop') as HTMLElement | null

	if (!overlay || !closeBtn || !fileInput) return

	const close = (): void => {
		closeOverlay(overlay, () => {
			fileInput.value = ''
		})
	}

	closeBtn.addEventListener('click', close)
	backdrop?.addEventListener('click', close)

	document.addEventListener('keydown', e => {
		if (e.key === 'Escape' && isOverlayOpen(overlay)) {
			e.preventDefault()
			close()
		}
	})

	fileInput.addEventListener('change', async () => {
		if (!fileInput.files || !fileInput.files[0]) return
		const file = fileInput.files[0]
		try {
			const text = await file.text()
			const parsed = JSON.parse(text) as unknown
			let imported: StoredStatusProfile[] = []

			if (Array.isArray(parsed)) {
				if (parsed.length && typeof (parsed[0] as Record<string, unknown>)?.name === 'string') {
					imported = parsed as StoredStatusProfile[]
				} else {
					const items = parsed as CustomStatusItem[]
					imported = [
						{
							name: file.name.replace(/\.json$/i, ''),
							items,
							createdAt: new Date().toISOString(),
						},
					]
				}
			} else if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
				const obj = parsed as Record<string, unknown>
				if (Array.isArray(obj.items)) {
					imported = [
						{
							name:
								typeof obj.name === 'string'
									? obj.name
									: file.name.replace(/\.json$/i, '') || 'Imported status profile',
							items: obj.items as CustomStatusItem[],
							createdAt: new Date().toISOString(),
						},
					]
				}
			}

			if (imported.length) {
				const current = getStatusProfiles()
				setStatusProfiles(current.concat(imported))
				renderStatusProfiles()
			}
		} catch {}
		close()
	})
}

export function openStatusImportOverlay(): void {
	const overlay = document.getElementById('status-import-overlay') as HTMLElement | null
	if (overlay) openOverlay(overlay)
}
