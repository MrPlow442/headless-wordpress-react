<?php
/**
 * Theme setup functions
 * 
 * @package PersonalTravelBlog
 */

if (!function_exists('personal_travel_blog_theme_setup')) {
    function personal_travel_blog_theme_setup() {
        add_theme_support( 'title-tag' );
        add_theme_support( 'post-thumbnails' );
        add_theme_support('custom-logo', [
            'height' => 100,
            'width' => 100,
            'flex-height' => true,
            'flex-width' => true,
        ]);
        // add_theme_support( 'responsive-embeds' );
        add_theme_support('html5', [
            'search-form',
            'comment-form',
            'comment-list',
            'gallery',
            'caption',
            'style',
            'script',
        ]);

         register_nav_menus([
            'primary' => esc_html__('Primary Menu', 'personal-travel-blog'),
            'footer' => esc_html__('Footer Menu', 'personal-travel-blog'),
        ]);
    }
    add_action( 'after_setup_theme', 'personal_travel_blog_theme_setup' );
}