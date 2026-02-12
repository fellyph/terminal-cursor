document.addEventListener( 'DOMContentLoaded', function () {
	var textarea = document.getElementById( 'comment' );
	if ( ! textarea ) {
		return;
	}

	// Build terminal chrome around the textarea.
	var wrapper = document.createElement( 'div' );
	wrapper.className = 'terminal-cursor-wrapper';

	// Title bar.
	var titlebar = document.createElement( 'div' );
	titlebar.className = 'terminal-cursor-titlebar';
	titlebar.setAttribute( 'aria-hidden', 'true' );

	var dots = document.createElement( 'span' );
	dots.className = 'terminal-cursor-dots';

	var dotRed = document.createElement( 'span' );
	dotRed.className = 'terminal-cursor-dot terminal-cursor-dot--red';
	var dotYellow = document.createElement( 'span' );
	dotYellow.className = 'terminal-cursor-dot terminal-cursor-dot--yellow';
	var dotGreen = document.createElement( 'span' );
	dotGreen.className = 'terminal-cursor-dot terminal-cursor-dot--green';
	dots.appendChild( dotRed );
	dots.appendChild( dotYellow );
	dots.appendChild( dotGreen );

	var title = document.createElement( 'span' );
	title.className = 'terminal-cursor-title';
	title.textContent = 'guest@wordpress — comment';

	var status = document.createElement( 'span' );
	status.className = 'terminal-cursor-status';

	titlebar.appendChild( dots );
	titlebar.appendChild( title );
	titlebar.appendChild( status );
	wrapper.appendChild( titlebar );

	// Body container.
	var body = document.createElement( 'div' );
	body.className = 'terminal-cursor-body';

	// Prompt label.
	var prompt = document.createElement( 'span' );
	prompt.className = 'terminal-cursor-prompt';
	prompt.setAttribute( 'aria-hidden', 'true' );

	var promptUser = document.createElement( 'span' );
	promptUser.className = 'terminal-cursor-prompt-user';
	promptUser.textContent = 'guest';

	var promptPath = document.createElement( 'span' );
	promptPath.className = 'terminal-cursor-prompt-path';
	promptPath.textContent = ':';

	var promptSymbol = document.createElement( 'span' );
	promptSymbol.className = 'terminal-cursor-prompt-symbol';
	promptSymbol.textContent = '~$';

	prompt.appendChild( promptUser );
	prompt.appendChild( promptPath );
	prompt.appendChild( promptSymbol );
	prompt.appendChild( document.createTextNode( ' ' ) );

	// Measure prompt width to offset textarea padding.
	var measure = document.createElement( 'span' );
	measure.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-family:inherit;font-size:14px;';
	measure.textContent = 'guest:~$ \u00a0';
	document.body.appendChild( measure );
	var promptWidth = measure.offsetWidth;
	document.body.removeChild( measure );

	textarea.style.paddingLeft = ( 16 + promptWidth ) + 'px';

	// Insert textarea into body.
	textarea.parentNode.insertBefore( wrapper, textarea );
	body.appendChild( prompt );
	body.appendChild( textarea );

	// Scanlines overlay.
	var scanlines = document.createElement( 'div' );
	scanlines.className = 'terminal-cursor-scanlines';
	scanlines.setAttribute( 'aria-hidden', 'true' );
	body.appendChild( scanlines );

	wrapper.appendChild( body );

	// Status bar.
	var statusbar = document.createElement( 'div' );
	statusbar.className = 'terminal-cursor-statusbar';
	statusbar.setAttribute( 'aria-hidden', 'true' );
	var charCount = document.createElement( 'span' );
	charCount.textContent = 'Ln 1, Col 0';
	charCount.setAttribute( 'aria-live', 'polite' );
	charCount.setAttribute( 'aria-hidden', 'false' );
	var mode = document.createElement( 'span' );
	mode.className = 'terminal-cursor-statusbar-mode';
	mode.textContent = 'INSERT';
	statusbar.appendChild( mode );
	statusbar.appendChild( charCount );
	wrapper.appendChild( statusbar );

	// Focus / blur.
	textarea.addEventListener( 'focus', function () {
		wrapper.classList.add( 'focused' );
	} );

	textarea.addEventListener( 'blur', function () {
		wrapper.classList.remove( 'focused' );
	} );

	// Update status bar line/col count.
	function updateStatus() {
		var val = textarea.value.substring( 0, textarea.selectionStart );
		var lines = val.split( '\n' );
		var ln = lines.length;
		var col = lines[ lines.length - 1 ].length;
		charCount.textContent = 'Ln ' + ln + ', Col ' + col;
	}

	textarea.addEventListener( 'input', updateStatus );
	textarea.addEventListener( 'click', updateStatus );
	textarea.addEventListener( 'keyup', updateStatus );
} );
