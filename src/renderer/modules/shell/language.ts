import i18next from 'i18next'
import { setMainLanguage } from '../../../main/translations'
import i18n from '../core/i18n'
import { updatePlaceholders } from './placeholders'

const SUPPORTED_LANGUAGES = ['en', 'ru', 'tr', 'zh', 'ja', 'de', 'fr', 'ko', 'pt', 'es']

type SupportedLanguage = 'en' | 'ru' | 'tr' | 'zh' | 'ja' | 'de' | 'fr' | 'ko' | 'pt' | 'es'

function isSupportedLanguage(language: string): language is SupportedLanguage {
	return SUPPORTED_LANGUAGES.includes(language)
}

export function applyLanguage(lang: string): void {
	document.body.classList.remove(
		'lang-en',
		'lang-ru',
		'lang-tr',
		'lang-zh',
		'lang-ja',
		'lang-de',
		'lang-fr',
		'lang-ko',
		'lang-pt',
		'lang-es'
	)

	document.body.classList.add(`lang-${lang}`)

	document.querySelectorAll('[data-i18n]').forEach(el => {
		const key = el.getAttribute('data-i18n')
		if (key) {
			el.textContent = i18n.t(key)
		}
	})

	document.querySelectorAll<HTMLElement>('[data-i18n-tooltip]').forEach(el => {
		const key = el.getAttribute('data-i18n-tooltip')
		if (key) {
			el.setAttribute('data-tooltip', i18n.t(key))
		}
	})

	document.querySelectorAll<HTMLElement>('[data-i18n-aria-label]').forEach(el => {
		const key = el.getAttribute('data-i18n-aria-label')
		if (key) {
			el.setAttribute('aria-label', i18n.t(key))
		}
	})

	document.querySelectorAll<HTMLInputElement>('[data-i18n-placeholder]').forEach(el => {
		const key = el.getAttribute('data-i18n-placeholder')
		if (key) {
			el.placeholder = i18n.t(key)
		}
	})

	document.querySelectorAll<HTMLElement>('[data-i18n-chip-placeholder]').forEach(el => {
		const key = el.getAttribute('data-i18n-chip-placeholder')
		if (key) {
			el.dataset.placeholder = i18n.t(key)
		}
	})

	document.querySelectorAll<HTMLElement>('.timestamp-mode-btn[data-language]').forEach(btn => {
		const btnLang = btn.getAttribute('data-language')
		btn.setAttribute('data-active', btnLang === lang ? 'true' : 'false')
	})
}

export async function setLanguage(lang: string): Promise<void> {
	if (!isSupportedLanguage(lang)) {
		return
	}

	localStorage.setItem('language', lang)

	const api = (window as any).electronAPI

	if (api?.setLanguage) {
		await api.setLanguage(lang)
	}

	await i18n.changeLanguage(lang)

	applyLanguage(lang)
	updatePlaceholders()

	document.dispatchEvent(
		new CustomEvent('language-changed', {
			detail: { language: lang },
		})
	)
}

export function tNative(key: string, replacements: Record<string, string> = {}): string {
	const msg = i18next.t(key, replacements) as string
	return msg
}

export async function initLanguage(): Promise<void> {
	const savedLanguage = localStorage.getItem('language')

	const initialLanguage = savedLanguage && isSupportedLanguage(savedLanguage) ? savedLanguage : 'en'

	if (!i18n.isInitialized) {
		await new Promise<void>(resolve => {
			i18n.on('initialized', () => resolve())
		})
	}

	applyLanguage(initialLanguage)

	document.querySelectorAll<HTMLElement>('.timestamp-mode-btn[data-language]').forEach(btn => {
		btn.addEventListener('click', () => {
			const lang = btn.getAttribute('data-language')

			if (lang) {
				setLanguage(lang)
				updatePlaceholders()
			}
		})
	})

	if (isSupportedLanguage(initialLanguage)) {
		setMainLanguage(initialLanguage)
	}
}
