import { app, BrowserWindow, Menu, Tray } from 'electron'
import * as path from 'path'
import { stopDiscordRich } from '../discord'
import { startDiscordRichLogic } from './ipc'
import { sendStatus } from './logging'
import { t } from './translations'
import { checkForUpdates } from './updates'
import { getMainWindow } from './window'

let tray: Tray | null = null
let _createWindow: (() => void) | null = null
let _markQuitting: (() => void) | null = null

function getAssetPath(...segments: string[]) {
	const appPath = app.isPackaged ? app.getAppPath() : process.cwd()
	return path.join(appPath, ...segments)
}

const iconPath = getAssetPath('public', 'favicons', 'logo.png')

function showOrCreateWindow(create: () => void) {
	let win = getMainWindow()

	if (!win || win.isDestroyed()) {
		create()
		win = getMainWindow()
	}

	if (!win || win.isDestroyed()) return

	if (win.isMinimized()) win.restore()

	win.show()
	win.focus()
}

function buildContextMenu(createWindow: () => void, markQuitting: () => void) {
	return Menu.buildFromTemplate([
		{ label: t('tray.appName'), enabled: false },
		{ type: 'separator' },
		{
			label: t('tray.showWindow'),
			accelerator: 'CmdOrCtrl+,',
			click: () => showOrCreateWindow(createWindow),
		},
		{
			label: t('tray.restartPresence'),
			accelerator: 'CmdOrCtrl+R',
			click: async () => {
				const win = getMainWindow() || BrowserWindow.getAllWindows()[0]
				if (!win || win.isDestroyed()) return
				stopDiscordRich()
				startDiscordRichLogic(payload => {
					if (win.isDestroyed()) return
					win.webContents.send('rpc-update', payload)
				})
			},
		},
		{
			label: t('tray.stopPresence'),
			accelerator: 'CmdOrCtrl+D',
			click: async () => {
				const win = getMainWindow() || BrowserWindow.getAllWindows()[0]
				if (!win || win.isDestroyed()) return
				stopDiscordRich()
				sendStatus('RPC_DISABLED')
			},
		},
		{ type: 'separator' },
		{
			label: t('tray.checkUpdates'),
			accelerator: 'CmdOrCtrl+U',
			click: () => {
				showOrCreateWindow(createWindow)
				checkForUpdates({ log: false })
			},
		},
		{ type: 'separator' },
		{
			label: t('tray.quit'),
			accelerator: 'CmdOrCtrl+Q',
			click: () => {
				markQuitting()
				stopDiscordRich()
				app.quit()
			},
		},
	])
}

export function createTray(createWindow: () => void, markQuitting: () => void) {
	_createWindow = createWindow
	_markQuitting = markQuitting

	tray = new Tray(iconPath)
	tray.setToolTip('Void Presence')
	tray.setContextMenu(buildContextMenu(createWindow, markQuitting))
	tray.on('click', () => showOrCreateWindow(createWindow))
	tray.on('double-click', () => showOrCreateWindow(createWindow))
}

export function updateTrayMenu() {
	if (!tray || tray.isDestroyed()) return
	if (!_createWindow || !_markQuitting) return
	tray.setContextMenu(buildContextMenu(_createWindow, _markQuitting))
}
