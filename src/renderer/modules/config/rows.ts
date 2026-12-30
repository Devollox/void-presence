import { t } from 'i18next'
import {
	ButtonPair,
	CycleEntry,
	ImageCycleEntry,
	PartyCycleEntry,
	StatusCycleEntry,
	TimeCycleEntry,
} from '../../../types/types'
import { createRow } from '../helpers/create-row'

export function createButtonPairRow(
	pair: ButtonPair,
	index: number,
	onChange: (pair: ButtonPair) => void,
	onRemove: () => void
): HTMLDivElement {
	return createRow(index, {
		className: 'pair-row',
		inputs: [
			{
				placeholder: t('placeholders.buttonName1'),
				value: pair.label1 || '',
				i18nKey: 'placeholders.buttonName1',
			},
			{ placeholder: t('placeholders.url1'), value: pair.url1 || '', i18nKey: 'placeholders.url1' },
			{
				placeholder: t('placeholders.buttonName2Optional'),
				value: pair.label2 || '',
				i18nKey: 'placeholders.buttonName2Optional',
			},
			{
				placeholder: t('placeholders.url2Optional'),
				value: pair.url2 || '',
				i18nKey: 'placeholders.url2Optional',
			},
		],
		onChange: (values: any) =>
			onChange({
				label1: values.input1,
				url1: (values.input2 as string).replace(/\s+/g, ''),
				label2: values.input3,
				url2: (values.input4 as string).replace(/\s+/g, ''),
			}),
		onRemove,
	})
}

export function createCycleRow(
	entry: CycleEntry,
	index: number,
	onChange: (entry: CycleEntry) => void,
	onRemove: () => void
): HTMLDivElement {
	return createRow(index, {
		className: 'cycle-row',
		inputs: [
			{
				placeholder: t('placeholders.details'),
				value: entry.details || '',
				i18nKey: 'placeholders.details',
			},
			{
				placeholder: t('placeholders.stateOptional'),
				value: entry.state || '',
				i18nKey: 'placeholders.stateOptional',
			},
		],
		onChange: (values: any) =>
			onChange({
				details: values.input1,
				state: values.input2,
			}),
		onRemove,
	})
}

export function createTimeRow(
	entry: TimeCycleEntry,
	index: number,
	onChange: (entry: TimeCycleEntry) => void,
	onRemove: () => void
): HTMLDivElement {
	return createRow(index, {
		className: 'cycle-row',
		inputs: [
			{
				placeholder: t('placeholders.labelOptional'),
				value: entry.label || '',
				i18nKey: 'placeholders.labelOptional',
			},
			{
				placeholder: t('placeholders.durationSec'),
				value:
					typeof entry.seconds === 'number'
						? String(entry.seconds)
						: (entry.seconds as string) || '',
				i18nKey: 'placeholders.durationSec',
			},
		],
		onChange: (values: any) =>
			onChange({
				label: values.input1,
				seconds: values.input2,
			}),
		onRemove,
	})
}

export function createPartyRow(
	party: PartyCycleEntry,
	index: number,
	onChange: (party: PartyCycleEntry) => void,
	onRemove: () => void
): HTMLDivElement {
	return createRow(index, {
		className: 'party-row',
		inputs: [
			{
				placeholder: t('placeholders.currentPartySizeOptional'),
				value: party.sizeCurrent?.toString() ?? '',
				i18nKey: 'placeholders.currentPartySizeOptional',
			},
			{
				placeholder: t('placeholders.maxPartySizeOptional'),
				value: party.sizeMax?.toString() ?? '',
				i18nKey: 'placeholders.maxPartySizeOptional',
			},
		],
		onChange: (values: any) =>
			onChange({
				sizeCurrent: values.input1,
				sizeMax: values.input2,
			}),
		onRemove,
	})
}

function getImageFileName(url: string): string {
	if (!url) return ''
	try {
		const clean = url.trim()
		const segment = clean.split('/').pop() || clean
		return segment.split('?')[0] || clean
	} catch {
		return url
	}
}

export function createImageCycleRow(
	entry: ImageCycleEntry,
	index: number,
	onChange: (entry: ImageCycleEntry) => void,
	onRemove: () => void
): HTMLDivElement {
	const row = document.createElement('div')
	row.className = 'presence-list-item'
	row.dataset.index = String(index)

	const handle = document.createElement('div')
	handle.className = 'presence-drag-handle'
	handle.setAttribute('aria-hidden', 'true')
	handle.innerHTML = `<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="4" cy="3" r="1" fill="currentColor"/><circle cx="8" cy="3" r="1" fill="currentColor"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="8" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="9" r="1" fill="currentColor"/><circle cx="8" cy="9" r="1" fill="currentColor"/></svg>`
	handle.draggable = false

	const wrap = document.createElement('div')
	wrap.className = 'presence-list-inputs'

	const largeImageUrl = (entry.largeImage || '').trim()
	const chipWrapper = document.createElement('div')
	chipWrapper.className = 'presence-list-image-chip-wrapper'
	chipWrapper.dataset.editing = 'false'

	const imageChip = document.createElement('div')
	imageChip.className = 'presence-list-image-chip'
	imageChip.title = largeImageUrl
	imageChip.dataset.placeholder = t('placeholders.largeImageUrl')

	const imgEl = document.createElement('img')
	imgEl.className = 'presence-list-image-chip-img'
	imgEl.alt = ''
	imgEl.src = largeImageUrl || ''
	imgEl.style.display = largeImageUrl ? '' : 'none'
	imgEl.onerror = () => {
		imgEl.style.display = 'none'
	}
	imgEl.onload = () => {
		imgEl.style.display = ''
	}

	const chipLabel = document.createElement('span')
	chipLabel.className = 'presence-list-image-chip-label'
	chipLabel.dataset.placeholder = t('placeholders.largeImageUrl')
	chipLabel.dataset.i18nPlaceholder = 'placeholders.largeImageUrl'
	chipLabel.dataset.i18nChipPlaceholder = 'placeholders.largeImageUrl'
	chipLabel.textContent = getImageFileName(largeImageUrl)

	const largeImageInput = document.createElement('input')
	largeImageInput.className = 'presence-list-input presence-list-image-chip-input'
	largeImageInput.placeholder = t('placeholders.largeImageUrl')
	largeImageInput.dataset.i18nPlaceholder = 'placeholders.largeImageUrl'
	largeImageInput.value = largeImageUrl

	imageChip.appendChild(imgEl)
	imageChip.appendChild(chipLabel)
	chipWrapper.appendChild(imageChip)
	chipWrapper.appendChild(largeImageInput)

	imageChip.addEventListener('click', () => {
		chipWrapper.dataset.editing = 'true'
		largeImageInput.focus()
		largeImageInput.select()
	})

	const commitLargeImage = () => {
		const val = largeImageInput.value.replace(/\s+/g, '')
		largeImageInput.value = val
		if (!val) imgEl.style.display = 'none'
		imgEl.src = val
		chipLabel.textContent = getImageFileName(val)
		imageChip.title = val
		chipWrapper.dataset.editing = 'false'
		onChange({
			largeImage: val,
			largeText: largeTextInput.value,
			smallImage: (smallImageInput.value as string).replace(/\s+/g, ''),
			smallText: smallTextInput.value,
		})
	}

	largeImageInput.addEventListener('blur', commitLargeImage)
	largeImageInput.addEventListener('keydown', e => {
		if (e.key === 'Enter') largeImageInput.blur()
		if (e.key === 'Escape') {
			largeImageInput.value = entry.largeImage || ''
			largeImageInput.blur()
		}
	})
	largeImageInput.addEventListener('input', () => {
		const val = largeImageInput.value
		imgEl.src = val
	})

	wrap.appendChild(chipWrapper)

	const largeTextInput = document.createElement('input')
	largeTextInput.className = 'presence-list-input'
	largeTextInput.placeholder = t('placeholders.largeHoverTextOptional')
	largeTextInput.dataset.i18nPlaceholder = 'placeholders.largeHoverTextOptional'
	largeTextInput.value = entry.largeText || ''
	largeTextInput.addEventListener('input', () => {
		onChange({
			largeImage: largeImageInput.value.replace(/\s+/g, ''),
			largeText: largeTextInput.value,
			smallImage: smallImageInput.value.replace(/\s+/g, ''),
			smallText: smallTextInput.value,
		})
	})
	wrap.appendChild(largeTextInput)

	const smallImageUrl = (entry.smallImage || '').trim()

	const smallChipWrapper = document.createElement('div')
	smallChipWrapper.className = 'presence-list-image-chip-wrapper'
	smallChipWrapper.dataset.editing = 'false'

	const smallImageChip = document.createElement('div')
	smallImageChip.className = 'presence-list-image-chip'
	smallImageChip.title = smallImageUrl
	smallImageChip.dataset.placeholder = t('placeholders.smallImageUrlOptional')

	const smallImgEl = document.createElement('img')
	smallImgEl.className = 'presence-list-image-chip-img'
	smallImgEl.alt = ''
	smallImgEl.src = smallImageUrl || ''
	smallImgEl.style.display = smallImageUrl ? '' : 'none'
	smallImgEl.onerror = () => {
		smallImgEl.style.display = 'none'
	}
	smallImgEl.onload = () => {
		smallImgEl.style.display = ''
	}

	const smallChipLabel = document.createElement('span')
	smallChipLabel.className = 'presence-list-image-chip-label'
	smallChipLabel.dataset.placeholder = t('placeholders.smallImageUrlOptional')
	smallChipLabel.dataset.i18nPlaceholder = 'placeholders.smallImageUrlOptional'
	smallChipLabel.dataset.i18nChipPlaceholder = 'placeholders.smallImageUrlOptional'
	smallChipLabel.textContent = getImageFileName(smallImageUrl)

	const smallImageInput = document.createElement('input')
	smallImageInput.className = 'presence-list-input presence-list-image-chip-input'
	smallImageInput.placeholder = t('placeholders.smallImageUrlOptional')
	smallImageInput.dataset.i18nPlaceholder = 'placeholders.smallImageUrlOptional'
	smallImageInput.value = smallImageUrl

	smallImageChip.appendChild(smallImgEl)
	smallImageChip.appendChild(smallChipLabel)
	smallChipWrapper.appendChild(smallImageChip)
	smallChipWrapper.appendChild(smallImageInput)

	smallImageChip.addEventListener('click', () => {
		smallChipWrapper.dataset.editing = 'true'
		smallImageInput.focus()
		smallImageInput.select()
	})

	const commitSmallImage = () => {
		const val = smallImageInput.value.replace(/\s+/g, '')
		smallImageInput.value = val
		if (!val) smallImgEl.style.display = 'none'
		smallImgEl.src = val
		smallChipLabel.textContent = getImageFileName(val)
		smallImageChip.title = val
		smallChipWrapper.dataset.editing = 'false'
		onChange({
			largeImage: largeImageInput.value.replace(/\s+/g, ''),
			largeText: largeTextInput.value,
			smallImage: val,
			smallText: smallTextInput.value,
		})
	}

	smallImageInput.addEventListener('blur', commitSmallImage)
	smallImageInput.addEventListener('keydown', e => {
		if (e.key === 'Enter') smallImageInput.blur()
		if (e.key === 'Escape') {
			smallImageInput.value = entry.smallImage || ''
			smallImageInput.blur()
		}
	})
	smallImageInput.addEventListener('input', () => {
		smallImgEl.src = smallImageInput.value
	})

	wrap.appendChild(smallChipWrapper)

	const smallTextInput = document.createElement('input')
	smallTextInput.className = 'presence-list-input'
	smallTextInput.placeholder = t('placeholders.smallHoverTextOptional')
	smallTextInput.dataset.i18nPlaceholder = 'placeholders.smallHoverTextOptional'
	smallTextInput.value = entry.smallText || ''
	smallTextInput.addEventListener('input', () => {
		onChange({
			largeImage: largeImageInput.value.replace(/\s+/g, ''),
			largeText: largeTextInput.value,
			smallImage: smallImageInput.value.replace(/\s+/g, ''),
			smallText: smallTextInput.value,
		})
	})
	wrap.appendChild(smallTextInput)

	const remove = document.createElement('button')
	remove.className = 'presence-list-remove'
	remove.type = 'button'
	remove.setAttribute('aria-label', 'Remove')
	remove.innerHTML = `<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 2l8 8M10 2L2 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`
	remove.addEventListener('click', e => {
		e.preventDefault()
		onRemove()
	})

	row.appendChild(handle)
	row.appendChild(wrap)
	row.appendChild(remove)
	return row
}

export function createStatusRow(
	entry: StatusCycleEntry,
	index: number,
	onChange: (entry: StatusCycleEntry) => void,
	onRemove: () => void
): HTMLDivElement {
	return createRow(index, {
		className: 'cycle-row',
		inputs: [
			{
				placeholder: t('placeholders.text'),
				value: entry.text || '',
				i18nKey: 'placeholders.text',
			},
			{
				placeholder: t('placeholders.emojiOptional'),
				value: entry.emoji || '',
				i18nKey: 'placeholders.emojiOptional',
			},
		],
		onChange: (values: any) =>
			onChange({
				text: values.input1,
				emoji: values.input2 || null,
			}),
		onRemove,
	})
}
