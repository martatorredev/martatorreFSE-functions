<?php

function mtdev_matomo_analytics() {
  ?>
  <!-- Matomo -->
  <script>
    var _paq = window._paq = window._paq || [];
    /* tracker methods like "setCustomDimension" should be called before "trackPageView" */
    _paq.push(['trackPageView']);
    _paq.push(['enableLinkTracking']);
    (function() {
      var u="//analytics.martatorre.dev/";
      _paq.push(['setTrackerUrl', u+'matomo.php']);
      _paq.push(['setSiteId', '1']);
      var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
      g.async=true; g.src=u+'matomo.js'; s.parentNode.insertBefore(g,s);
    })();
  </script>
  <!-- End Matomo Code -->
  <?php
}

add_action( 'wp_head', 'mtdev_matomo_analytics' );

function mtdev_a11y_enqueue() {
	wp_enqueue_script(
		'mtdev-a11y',
		MTDEV_EXTRAS_PLUGIN_URL . 'assets/a11y.js',
		array(),
		'1.0',
		true
	);
}
add_action( 'wp_enqueue_scripts', 'mtdev_a11y_enqueue' );
