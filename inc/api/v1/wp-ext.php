<?php
/**
 * Personal Travel Blog REST API
 *
 * @package PersonalTravelBlog
 */

if (!defined('ABSPATH')) {
    exit;
}

define('WP_EXT_NAMESPACE', 'wp-ext/v1');

function register_personal_travel_blog_wp_menu_endpoints() {
  // Get all menu locations
  // URL: /wp-json/wp-ext/v1/menus
  register_rest_route(
    WP_EXT_NAMESPACE,
    '/menus',
    [
      'methods'             => 'GET',
      'callback'            => function() { return rest_ensure_response(Menu_Utils::get_all_menu_locations()); },
      'permission_callback' => function() { return true; }
    ]
  );

  // Get menu items for a specific location
  // URL(s):
  //   - /wp-json/wp-ext/v1/menus/primary
  //   - /wp-json/wp-ext/v1/menus/footer
  register_rest_route(
    WP_EXT_NAMESPACE,
    '/menus/(?P<location>\w+)',
    [
      'methods'             => 'GET',
      'callback'            => function($request) { return rest_ensure_response(Menu_Utils::get_menu_by_location($request->get_param('location'))); },
      'permission_callback' => function() { return true; },
      'args'                => [
        'location' => [
          'description'       => 'The menu location slug (e.g., primary, footer)',
          'type'              => 'string',
          'required'          => true,
          'validate_callback' => function($param) {
            return is_string($param);
          }
        ]
      ]
    ]
  );
}
add_action('rest_api_init', 'register_personal_travel_blog_wp_menu_endpoints');
