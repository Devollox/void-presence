export function initPreloadState(): void {
	try {
		if (localStorage.getItem('vp_hide_tutorial') === '1') {
			document.documentElement.setAttribute('data-tutorial-done', 'true')
		}
		if (localStorage.getItem('vp_hide_cloud_tutorial') === '1') {
			document.documentElement.setAttribute('data-cloud-tutorial-done', 'true')
		}
		if (localStorage.getItem('vp_hide_status_tutorial') === '1') {
			document.documentElement.setAttribute('data-status-tutorial-done', 'true')
		}
		if (window.innerWidth < 600) {
			document.documentElement.setAttribute('data-narrow', 'true')
		}
		var _t = localStorage.getItem('vp_theme')
		if (_t === 'dark' || _t === 'light') {
			document.documentElement.classList.add(_t)
			document.documentElement.dataset.theme = _t
		}
	} catch (e) {}
}
