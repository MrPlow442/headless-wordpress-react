<?php
/**
 * Asset loading and enqueuing
 *
 * @package PersonalTravelBlog
 */

if (!defined('ABSPATH')) {
    exit;
}

function personal_travel_blog_enqueue_assets() {

    $build_dir = get_template_directory() . '/build';

    if (!is_dir($build_dir)) {
        if (WP_DEBUG) {
            echo '<!-- Travel Blog: Run "npm run watch" in terminal -->';
        } else {
            error_log('Travel Blog theme: dist directory not found. Run npm run build.');
        }
        return;
    }

    $manifest_path = $build_dir . '/.vite/manifest.json';

    if (!file_exists($manifest_path)) {
        error_log('Travel Blog theme: Vite manifest not found. No assets can be loaded.');
        return;
    }

    $manifest = json_decode(file_get_contents($manifest_path), true);

    if (!$manifest || json_last_error() !== JSON_ERROR_NONE) {
        error_log('Travel Blog theme: Error while parsing Vite manifest: ' . json_last_error_msg());
        return;
    }

    foreach ($manifest as $key => $entry) {

        if (!isset($entry['isEntry']) || $entry['isEntry'] === false) {
            continue;
        }

        if (isset($entry['file'])) {
            $js_file = $entry['file'];
            $js_url = get_template_directory_uri() . '/build/' . $js_file;
            $js_handle = 'personal-travel-blog-' . sanitize_title($key);

            // main script
            wp_enqueue_script(
                $js_handle,
                $js_url,
                [],
                null,
                true
            );

            wp_localize_script(
              $js_handle,
              'themeConfig',
              [
                'siteUrl' => get_site_url(),
                'restUrl' => esc_url_raw(rest_url()),
                'nonce' => wp_create_nonce('wp_rest'),
              ]
              );
        }

        // CSS
        if (isset($entry['css']) && is_array($entry['css'])) {
            foreach ($entry['css'] as $index => $css_file) {
                $css_url = get_template_directory_uri() . '/build/' . $css_file;
                $css_handle = 'personal-travel-blog-vite-css-' . sanitize_title($key) . '-' . $index;

                wp_enqueue_style(
                    $css_handle,
                    $css_url,
                    [],
                    null
                );
            }
        }

        // Assets preload
        if (isset($entry['assets']) && is_array($entry['assets'])) {
            foreach ($entry['assets'] as $asset_file) {
                $asset_url = get_template_directory_uri() . '/build/' . $asset_file;

                if (strpos($asset_file, '.woff') !== false || strpos($asset_file, '.woff2') !== false) {
                    add_action('wp_head', function() use ($asset_url) {
                        echo '<link rel="preload" href="' . esc_url($asset_url) . '" as="font" type="font/woff2" crossorigin>';
                    });
                }
            }
        }
        break;
    }

    wp_enqueue_style('personal-travel-blog-style', get_stylesheet_uri());
}
add_action('wp_enqueue_scripts', 'personal_travel_blog_enqueue_assets');
