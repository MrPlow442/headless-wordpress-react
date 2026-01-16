<?php

if (!class_exists('Menu_Utils')) {
  class Menu_Utils {

    public static function get_all_menu_locations() {
      $menu_locations = get_nav_menu_locations();

      if ( empty( $menu_locations ) ) {
        return array();
      }

      $menus = array();

      foreach ( $menu_locations as $location_slug => $menu_id ) {
        $menu_object = get_term( $menu_id, 'nav_menu' );

        if ( is_wp_error( $menu_object ) || ! $menu_object ) {
          continue;
        }

        $menu_items = wp_get_nav_menu_items( $menu_id );

        if ( ! is_array( $menu_items ) ) {
          $menu_items = array();
        }

        $processed_items = self::process_menu_items( $menu_items );

        $menus[ $location_slug ] = array(
          'id'       => $menu_id,
          'name'     => $menu_object->name,
          'slug'     => $menu_object->slug,
          'location' => $location_slug,
          'items'    => $processed_items,
        );
      }

      return $menus;
    }


    public static function get_menu_by_location( $location ) {
      if ( empty( $location ) ) {
        return new WP_Error(
          'missing_location',
          'Menu location is required'
        );
      }

      $menu_locations = get_nav_menu_locations();

      if ( ! isset( $menu_locations[ $location ] ) ) {
        return new WP_Error(
          'invalid_location',
          'Menu location "' . sanitize_text_field( $location ) . '" does not exist'
        );
      }

      $menu_id = $menu_locations[ $location ];

      $menu_items = wp_get_nav_menu_items( $menu_id );

      if ( ! is_array( $menu_items ) ) {
        $menu_items = array();
      }

      $processed_items = self::process_menu_items( $menu_items );

      $menu_object = get_term( $menu_id, 'nav_menu' );

      $response = array(
        'id'       => $menu_id,
        'name'     => $menu_object->name,
        'slug'     => $menu_object->slug,
        'location' => $location,
        'items'    => $processed_items,
      );

      return $response;
    }


    private static function process_menu_items( $menu_items ) {
      $processed_items = array();

      if ( ! is_array( $menu_items ) || empty( $menu_items ) ) {
        return $processed_items;
      }

      foreach ( $menu_items as $item ) {
        $slug = '';
        $label = '';

        switch ( $item->type ) {
          case 'post_type': // Links to posts or pages
            $slug = get_post_field( 'post_name', $item->object_id );
            $label = get_post_field( 'post_title', $item->object_id );
            break;

          case 'taxonomy': // Links to category/tag archive
            $term = get_term( $item->object_id );
            if ( ! is_wp_error( $term ) ) {
              $slug = $term->slug;
              $label = $term->name;
            }
            break;

          case 'custom': // Custom links
          default:
            $slug = $item->url;
            break;
        }

        // Only first level children for now
        if ( ! isset( $processed_items_map ) ) {
          $processed_items_map = array();
        }

        $processed_item = array(
          'id'          => (int) $item->ID,
          'title'       => $item->title,
          'label'       => $label,
          'url'         => $item->url,
          'slug'        => $slug,
          'type'        => $item->type,
          'object_id'   => (int) $item->object_id,
          'object'      => $item->object,
          'parent_id'   => (int) $item->menu_item_parent,
          'description' => $item->description,
          'target'      => $item->target,
          'attr_title'  => $item->attr_title,
          'xfn'         => $item->xfn,
          'classes'     => is_array( $item->classes ) ? $item->classes : array(),
        );

        $processed_items_map[ $item->ID ] = $processed_item;
        $processed_items[] = $processed_item;
      }

      $hierarchical_items = array();

      foreach ( $processed_items as $item ) {
        if ( $item['parent_id'] === 0 ) {
          $item['children'] = array();
          $hierarchical_items[] = $item;
        }
      }

      foreach ( $processed_items as $item ) {
        if ( $item['parent_id'] !== 0 ) {
          foreach ( $hierarchical_items as &$parent_item ) {
            if ( $parent_item['id'] === $item['parent_id'] ) {
              if ( ! isset( $parent_item['children'] ) ) {
                $parent_item['children'] = array();
              }
              $parent_item['children'][] = $item;
              break;
            }
          }
        }
      }

      return $hierarchical_items;
    }
  }

}

