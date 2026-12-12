/**
 * Martatorre Accessibility Fixes
 */
(() => {

	// ── TOC: forzar aria-label en español ──
	const content = document.getElementById('content');
	if (content) {
		new MutationObserver((mutations, obs) => {
			const toggle = content.querySelector('.ez-toc-toggle');
			if (toggle) {
				toggle.setAttribute('aria-label', 'Alternar tabla de contenidos');
				const hide = toggle.querySelector('.eztoc-hide');
				if (hide) hide.textContent = 'Alternar';
				obs.disconnect();
			}
		}).observe(content, { childList: true, subtree: true });
	}

	// ── GForms: role="alert" en validación y confirmación ──
	const addRole = (wrapper) => {
		const errors = wrapper.querySelector('.gform_validation_errors');
		const confirmation = wrapper.querySelector('.gform_confirmation_message');
		if (errors && !errors.hasAttribute('role')) errors.setAttribute('role', 'alert');
		if (confirmation && !confirmation.hasAttribute('role')) confirmation.setAttribute('role', 'alert');
	};

	const observeWrapper = (wrapper) => {
		addRole(wrapper);
		new MutationObserver(() => addRole(wrapper))
			.observe(wrapper, { childList: true, subtree: true });
	};

	document.querySelectorAll('.gform_wrapper').forEach(observeWrapper);

})();
