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

export function createImageCycleRow(
	entry: ImageCycleEntry,
	index: number,
	onChange: (entry: ImageCycleEntry) => void,
	onRemove: () => void
): HTMLDivElement {
	return createRow(index, {
		className: 'image-row',
		inputs: [
			{
				placeholder: t('placeholders.largeImageUrl'),
				value: entry.largeImage || '',
				i18nKey: 'placeholders.largeImageUrl',
			},
			{
				placeholder: t('placeholders.largeHoverTextOptional'),
				value: entry.largeText || '',
				i18nKey: 'placeholders.largeHoverTextOptional',
			},
			{
				placeholder: t('placeholders.smallImageUrlOptional'),
				value: entry.smallImage || '',
				i18nKey: 'placeholders.smallImageUrlOptional',
			},
			{
				placeholder: t('placeholders.smallHoverTextOptional'),
				value: entry.smallText || '',
				i18nKey: 'placeholders.smallHoverTextOptional',
			},
		],
		onChange: (values: any) =>
			onChange({
				largeImage: (values.input1 as string).replace(/\s+/g, ''),
				largeText: values.input2,
				smallImage: (values.input3 as string).replace(/\s+/g, ''),
				smallText: values.input4,
			}),
		onRemove,
	})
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
