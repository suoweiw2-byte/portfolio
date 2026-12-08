jQuery(function ($) {
	if ( $('.partners-projects-page').length ) {

		// ── Touch detection: disable CSS hover, enable tap-to-flip ──────────
		document.addEventListener('touchstart', function ppTouchInit() {
			document.body.classList.add('pp-touch');
			document.removeEventListener('touchstart', ppTouchInit);
		}, { passive: true });

		// ── Tab switching ─────────────────────────────────────────────────
		$('.pp-tab').on('click', function() {
			var tab = $(this).data('tab');
			$('.pp-tab').removeClass('is-active').attr('aria-selected', 'false');
			$(this).addClass('is-active').attr('aria-selected', 'true');
			$('.pp-card-panel').removeClass('is-active').each(function() { this.hidden = true; });
			var $panel = $('#pp-panel-' + tab);
			$panel.addClass('is-active');
			$panel[0].hidden = false;
		});

		// ── Keyboard: arrow keys navigate tabs ───────────────────────────
		$('.pp-tab').on('keydown', function(e) {
			var $tabs = $('.pp-tab');
			var idx   = $tabs.index(this);
			if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
				e.preventDefault();
				$tabs.eq((idx + 1) % $tabs.length).focus().trigger('click');
			} else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
				e.preventDefault();
				$tabs.eq((idx - 1 + $tabs.length) % $tabs.length).focus().trigger('click');
			}
		});

		// ── Mobile card tap-to-flip ───────────────────────────────────────
		$(document).on('click', '.partners-projects-page .pp-card', function(e) {
			if (!document.body.classList.contains('pp-touch')) return;
			// Don't toggle flip when a project button inside was clicked
			if ($(e.target).closest('.pp-project-btn').length) return;
			var $card = $(this);
			var isFlipped = $card.hasClass('is-flipped');
			// Close all other flipped cards
			$('.pp-card.is-flipped').not($card).removeClass('is-flipped')
				.find('.pp-card-back').attr('aria-hidden', 'true');
			$('.pp-card.is-flipped').not($card).find('.pp-card-front').attr('aria-hidden', 'false');
			if (isFlipped) {
				$card.removeClass('is-flipped');
				$card.find('.pp-card-back').attr('aria-hidden', 'true');
				$card.find('.pp-card-front').attr('aria-hidden', 'false');
			} else {
				$card.addClass('is-flipped');
				$card.find('.pp-card-back').attr('aria-hidden', 'false');
				$card.find('.pp-card-front').attr('aria-hidden', 'true');
			}
		});

		// ── Accordion ────────────────────────────────────────────────────
		$(document).on('click', '.pp-acc-trigger', function() {
			var $btn    = $(this);
			var $body   = $('#' + $btn.attr('aria-controls'));
			var isOpen  = $btn.attr('aria-expanded') === 'true';

			// Close all open items
			$('.pp-acc-trigger[aria-expanded="true"]').each(function() {
				$(this).attr('aria-expanded', 'false');
				$('#' + $(this).attr('aria-controls')).attr('hidden', '');
			});

			// Open clicked item if it was closed
			if (!isOpen) {
				$btn.attr('aria-expanded', 'true');
				$body.removeAttr('hidden');
			}
		});

		// ── View all projects ─────────────────────────────────────────────
		$('.pp-view-all-btn').on('click', function() {
			var $btn   = $(this);
			var $extra = $('.pp-acc-extra');
			var isOpen = $btn.attr('aria-expanded') === 'true';
			if (isOpen) {
				// Collapse any open extra items first
				$extra.find('.pp-acc-trigger[aria-expanded="true"]').each(function() {
					$(this).attr('aria-expanded', 'false');
					$('#' + $(this).attr('aria-controls')).attr('hidden', '');
				});
				$extra.attr('hidden', '');
				$btn.attr('aria-expanded', 'false');
				$btn.find('.pp-view-all-label').text('View all projects');
			} else {
				$extra.removeAttr('hidden');
				$btn.attr('aria-expanded', 'true');
				$btn.find('.pp-view-all-label').text('Show fewer projects');
			}
		});

		// ── Project modal ─────────────────────────────────────────────────
		var $overlay      = $('#pp-modal-overlay');
		var $closeBtn     = $('#pp-modal-close');
		var lastFocused   = null;
		var FOCUSABLE     = 'a[href],button:not([disabled]),input,textarea,select,[tabindex]:not([tabindex="-1"])';

		function ppOpenModal(projectId) {
			if (typeof sdrgPPData === 'undefined' || !sdrgPPData[projectId]) return;
			var p = sdrgPPData[projectId];

			$('#pp-modal-title').text(p.title);
			$('#pp-modal-desc').text(p.description);
			$('#pp-modal-scale').text(p.scale);
			$('#pp-modal-scale').toggle(Boolean(p.scale));
			$('#pp-modal-scale').prev('dt').toggle(Boolean(p.scale));
			$('#pp-modal-source-row').prop('hidden', !p.source);
			$('#pp-modal-source').attr('href', p.source || null);
			$('#pp-modal-mode').text(p.mode);
			$('#pp-modal-population').text(p.population);
			$('#pp-modal-partner').text(p.partner);

			lastFocused = document.activeElement;
			$overlay[0].hidden = false;
			document.body.style.overflow = 'hidden';
			$closeBtn[0].focus();
		}

		function ppCloseModal() {
			$overlay[0].hidden = true;
			document.body.style.overflow = '';
			if (lastFocused) { lastFocused.focus(); }
		}

		// Open modal from card back project button
		$(document).on('click', '.pp-project-btn', function() {
			ppOpenModal($(this).data('project'));
		});

		// Close on close button
		$closeBtn.on('click', ppCloseModal);

		// Close on overlay backdrop click (not card)
		$overlay.on('click', function(e) {
			if ($(e.target).is($overlay)) { ppCloseModal(); }
		});

		// Close on Escape; trap focus inside modal
		$(document).on('keydown', function(e) {
			if ($overlay[0].hidden) return;

			if (e.key === 'Escape') {
				ppCloseModal();
				return;
			}

			if (e.key === 'Tab') {
				var $focusable = $overlay.find(FOCUSABLE).filter(':visible');
				if (!$focusable.length) { e.preventDefault(); return; }
				var first = $focusable[0];
				var last  = $focusable[$focusable.length - 1];
				if (e.shiftKey) {
					if (document.activeElement === first) {
						e.preventDefault();
						last.focus();
					}
				} else {
					if (document.activeElement === last) {
						e.preventDefault();
						first.focus();
					}
				}
			}
		});

	} // end partners-projects-page
});
