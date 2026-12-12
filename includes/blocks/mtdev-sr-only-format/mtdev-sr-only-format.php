<?php
/**
 * Formato de texto visualmente oculto.
 *
 * @package Martatorre
 */

defined( 'ABSPATH' ) || exit;

function mtdev_sr_only_format_enqueue() {
	$asset_path = __DIR__ . '/build/index.asset.php';

	if ( ! is_readable( $asset_path ) ) {
		return;
	}

	$asset = require $asset_path;

	$base_url = MTDEV_EXTRAS_PLUGIN_URL .
		'includes/blocks/mtdev-sr-only-format/build/';

	wp_enqueue_script(
		'mtdev-sr-only-format',
		$base_url . 'index.js',
		$asset['dependencies'],
		$asset['version'],
		true
	);

	wp_enqueue_style(
		'mtdev-sr-only-format',
		$base_url . 'index.css',
		array(),
		filemtime( __DIR__ . '/build/index.css' )
	);
}

add_action(
	'enqueue_block_editor_assets',
	'mtdev_sr_only_format_enqueue'
);
