<?php
/**
 * Plugin Name: Terminal Cursor
 * Description: Adds a blinking terminal-style cursor to the comment textarea.
 * Version: 1.0.0
 * Author: Fellyph Cintra
 * License: GPL-2.0-or-later
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'TERMINAL_CURSOR_VERSION', '1.0.0' );

add_action( 'wp_enqueue_scripts', 'terminal_cursor_enqueue_assets' );

function terminal_cursor_enqueue_assets() {
	if ( ! is_singular() || ! comments_open() ) {
		return;
	}

	wp_enqueue_style(
		'terminal-cursor',
		plugin_dir_url( __FILE__ ) . 'css/terminal-cursor.css',
		array(),
		TERMINAL_CURSOR_VERSION
	);

	wp_enqueue_script(
		'terminal-cursor',
		plugin_dir_url( __FILE__ ) . 'js/terminal-cursor.js',
		array(),
		TERMINAL_CURSOR_VERSION,
		true
	);
}
