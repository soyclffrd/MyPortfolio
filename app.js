(function() {
	const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
	const saved = localStorage.getItem('theme');
	const initial = saved || (prefersDark ? 'dark' : 'light');
	document.body.setAttribute('data-theme', initial === 'dark' ? 'dark' : 'light');
	const toggle = document.getElementById('themeToggle');
	toggle.checked = initial === 'dark';
	toggle.addEventListener('change', () => {
		const next = toggle.checked ? 'dark' : 'light';
		document.body.setAttribute('data-theme', next);
		localStorage.setItem('theme', next);
	});

	const year = document.getElementById('year');
	if (year) year.textContent = new Date().getFullYear();

	const layer = document.querySelector('.parallax-layer');
	const onScroll = () => {
		const y = window.scrollY || document.documentElement.scrollTop;
		layer && (layer.style.transform = `translateY(${y * 0.25}px)`);
	};
	window.addEventListener('scroll', onScroll, { passive: true });
	onScroll();

	const tilts = document.querySelectorAll('.tilt');
	tilts.forEach(card => {
		let rect;
		const calc = (e) => {
			rect = rect || card.getBoundingClientRect();
			const cx = rect.left + rect.width / 2;
			const cy = rect.top + rect.height / 2;
			const dx = (e.clientX - cx) / (rect.width / 2);
			const dy = (e.clientY - cy) / (rect.height / 2);
			card.style.transform = `rotateX(${(-dy * 6).toFixed(2)}deg) rotateY(${(dx * 6).toFixed(2)}deg) translateY(-2px)`;
		};
		const reset = () => { rect = undefined; card.style.transform = ''; };
		card.addEventListener('mousemove', calc);
		card.addEventListener('mouseleave', reset);
	});

	// Scroll reveal
	const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const revealEls = Array.from(document.querySelectorAll('[data-reveal], .reveal'));
	if (revealEls.length) {
		if (reduced || !('IntersectionObserver' in window)) {
			revealEls.forEach(el => el.classList.add('is-visible'));
		} else {
			const io = new IntersectionObserver((entries, obs) => {
				entries.forEach(entry => {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-visible');
						obs.unobserve(entry.target);
					}
				});
			}, { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
			revealEls.forEach(el => io.observe(el));
		}
	}

	// Mobile navigation toggle
	const navToggleButton = document.getElementById('navToggle');
	const primaryNav = document.getElementById('primaryNav');
	if (navToggleButton && primaryNav) {
		const closeMenu = () => {
			navToggleButton.setAttribute('aria-expanded', 'false');
			primaryNav.classList.remove('is-open');
		};
		const openMenu = () => {
			navToggleButton.setAttribute('aria-expanded', 'true');
			primaryNav.classList.add('is-open');
		};
		navToggleButton.addEventListener('click', () => {
			const isOpen = navToggleButton.getAttribute('aria-expanded') === 'true';
			isOpen ? closeMenu() : openMenu();
		});
		primaryNav.addEventListener('click', (e) => {
			const target = e.target;
			if (target && target.tagName === 'A') closeMenu();
		});
		window.addEventListener('resize', () => {
			if (window.innerWidth > 900) closeMenu();
		});
	}
})(); 