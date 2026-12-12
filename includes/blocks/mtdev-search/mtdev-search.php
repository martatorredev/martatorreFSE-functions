<?php
/**
 * Plugin Name: Bloque busqueda
 * Author:      Marta Torre
 */

function mtdev_search_block_init() {
	register_block_type( __DIR__ . '/build' );
}

add_action( 'init', 'mtdev_search_block_init' );
