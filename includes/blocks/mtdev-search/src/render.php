<?php
$search_url      = ! empty( $attributes['searchUrl'] ) ? $attributes['searchUrl'] : '';
$query_param     = ! empty( $attributes['queryParam'] ) ? $attributes['queryParam'] : 's';
$open_in_new_tab = ! empty( $attributes['openInNewTab'] ) ? $attributes['openInNewTab'] : false;
$label           = ! empty( $attributes['label'] ) ? $attributes['label'] : 'Buscador';
$placeholder     = ! empty( $attributes['placeholder'] ) ? $attributes['placeholder'] : 'Buscar...';

$action = ! empty( $search_url ) ? $search_url : home_url( '/' );

$target = $open_in_new_tab ? '_blank' : '_self';
$rel    = $open_in_new_tab ? 'noopener noreferrer' : '';

$unique_id  = 'mtdev-search-' . wp_unique_id();
$aria_label = ! empty( $label ) ? $label : 'Buscar';
?>

<div <?php echo get_block_wrapper_attributes( array( 'class' => 'mtdev-search-block' ) ); ?>>
	<form class="mtdev-search-block__form wp-block-search__button-inside wp-block-search__icon-button wp-block-search" action="<?php echo esc_url( $action ); ?>" method="GET" target="<?php echo esc_attr( $target ); ?>" <?php echo $rel ? 'rel="' . esc_attr( $rel ) . '"' : ''; ?>>
	<?php if ( $label ) : ?>
		<label class="mtdev-search-block__label" for="<?php echo esc_attr( $unique_id ); ?>">
		<?php echo esc_html( $label ); ?>
		</label>
	<?php endif; ?>
	<div class="mtdev-search-block__input-wrapper wp-block-search__inside-wrapper">
		<input
			class="mtdev-search-block__input wp-block-search__input"
			type="search"
			name="<?php echo esc_attr( $query_param ); ?>"
			id="<?php echo esc_attr( $unique_id ); ?>"
			placeholder="<?php echo esc_attr( $placeholder ); ?>"
		>
		<button
		aria-label="<?php echo esc_attr( $aria_label ); ?>"
		class="mtdev-search-block__button wp-block-search__button has-icon wp-element-button"
		type="submit"
		>
		<svg class="search-icon" viewBox="0 0 24 24" width="24" height="24">
		<path d="M13 5c-3.3 0-6 2.7-6 6 0 1.4.5 2.7 1.3 3.7l-3.8 3.8 1.1 1.1 3.8-3.8c1 .8 2.3 1.3 3.7 1.3 3.3 0 6-2.7 6-6S16.3 5 13 5zm0 10.5c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5 4.5 2 4.5 4.5-2 4.5-4.5 4.5z"></path>
		</svg>
		</button>
	</div>
	</form>
</div>
