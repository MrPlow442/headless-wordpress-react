<?php
/**
 * Personal Travel Blog Theme Functions
 *
 * @package PersonalTravelBlog
 */

if (!defined('ABSPATH')) {
    exit;
}

$theme_includes = [
    '/inc/utils/class-menu-utils.php',
    '/inc/setup/setup.php',
    '/inc/assets.php',
    '/inc/api/v1/wp-ext.php'
];

$admin_includes = [

];

foreach ($theme_includes as $file) {
    require_once get_theme_file_path($file);
}

if (is_admin()) {
    foreach ($admin_includes as $file) {
        require_once get_theme_file_path($file);
    }
}
