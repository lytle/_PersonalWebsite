// Site script: mobile menu, View All on the portfolio, and hover previews on
// the portfolio cards. Needs only jQuery.
;(function () {

	'use strict';

	// Fade the menu items in (or out) one after another.
	var menuAnimate = function(o, margin, duration, mul) {
		$('#fh5co-nav > ul > li').each(function(k){
			var el = $(this);
			setTimeout(function() {
				el.stop().animate({ opacity: o, marginRight: margin }, duration);
			}, k * mul);
		});
	};

	var burgerMenu = function() {
		$('body').on('click', '.js-fh5co-nav-toggle', function(evt){
			$('#fh5co-nav > ul > li').css({ marginRight: -50, opacity: 0 });
			$(this).toggleClass('active');

			var mainNav = $('#fh5co-main-nav');
			mainNav.slideToggle(400).toggleClass('active');

			if ( mainNav.hasClass('active') ) {
				menuAnimate(1, 0, 400, 200);
			} else {
				menuAnimate(0, -50, 1, 0);
			}
			evt.preventDefault();
		});

		// On phones, an in-page link (Contact) closes the open menu as it scrolls.
		// Closing the menu first, then scrolling, keeps the collapse from
		// cutting the scroll short.
		$('#fh5co-nav a[href^="#"]').on('click', function(evt){
			var target = document.getElementById(this.getAttribute('href').slice(1));
			if ( !target || !$('#fh5co-main-nav').hasClass('active') ) return;
			evt.preventDefault();
			$('.js-fh5co-nav-toggle').trigger('click');
			setTimeout(function(){
				target.scrollIntoView();
				history.replaceState(null, '', '#' + target.id);
			}, 450);
		});
	};

	var mobileMenuState = function() {
		if ( $(window).width() > 768 ) {
			$('#fh5co-main-nav').removeClass('active').show();
			$('#fh5co-nav > ul > li').attr('style', '');
		} else {
			$('.js-fh5co-nav-toggle').removeClass('active');
			$('#fh5co-main-nav').hide();
		}
	};

	// Portfolio cards: a media box with data-preview="clip.mp4" (or .webm,
	// .gif) plays that clip over the still while the card is hovered or
	// focused. The clip is only fetched the first time, so the page stays
	// light for visitors who never hover.
	var cardPreview = function() {
		var reduceMotion = window.matchMedia &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if ( reduceMotion ) return;

		$('.js-fh5co-card').each(function(){
			var $card = $(this),
				$media = $card.find('.fh5co-card-media[data-preview]');
			if ( !$media.length ) return;

			var src = $media.attr('data-preview'),
				isVideo = /\.(mp4|webm|mov)$/i.test(src),
				el = null;

			var start = function() {
				if ( !el ) {
					if ( isVideo ) {
						el = document.createElement('video');
						el.muted = true;
						el.loop = true;
						el.playsInline = true;
						el.setAttribute('aria-hidden', 'true');
					} else {
						el = document.createElement('img');
						el.alt = '';
					}
					el.className = 'fh5co-card-preview';
					el.src = src;
					$media.append(el);
				}
				if ( isVideo ) {
					el.currentTime = 0;
					var p = el.play();
					if ( p && p.catch ) p.catch(function(){});
				}
				$card.addClass('is-previewing');
			};
			var stop = function() {
				$card.removeClass('is-previewing');
				if ( el && isVideo ) el.pause();
			};

			$card.on('mouseenter focus', start).on('mouseleave blur', stop);
		});
	};

	var viewWorks = function() {
		$('.js-fh5co-view').click(function(evt){
			
			var $this = $(this);
			$this.toggleClass('active');
			$('.js-fh5co-more-works').stop(true, true).slideToggle(400);
			if ( $this.hasClass('active') ) {
				$this.find('.js-fh5co-view-text').text('View Less');
			} else {
				$this.find('.js-fh5co-view-text').text('View All');
			}

			evt.preventDefault();

		})
	};

	var wResize = function() {
		mobileMenuState();
		$(window).resize(mobileMenuState);
	};

	$(function(){
		burgerMenu();
		wResize();
		viewWorks();
		cardPreview();
	});

}());
