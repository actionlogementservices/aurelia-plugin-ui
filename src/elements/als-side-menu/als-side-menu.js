import { bindable, bindingMode, customElement } from 'aurelia-framework';
import { PLATFORM } from 'aurelia-pal';

/**
 * @typedef {object} AlsSideMenuItem
 * @property {string} label text of the item
 * @property {string} [id] id of the link or button of the item (e.g. for the e2e tests)
 * @property {string} [icon] classes of the icon, of any icon font (e.g. `bi bi-house`, `fa-solid fa-house`); collapsed,
 * the menu only displays the icons of the first level items, the first two letters of the label replacing a missing
 * one
 * @property {string} [href] url: the item is a link
 * @property {() => void} [click] called when the item is not a link
 * @property {boolean} [active] whether the item is the current page (`aria-current="page"`)
 * @property {AlsSideMenuItem[]} [children] items of the sub menu, opened and closed by the item
 * @property {boolean} [expanded] whether the sub menu is open; by default, open when one of its items is active
 */

let instances = 0;

/**
 * Implements the **`als-side-menu` custom element** that displays a navigation menu beside the page content, which it
 * never covers: collapsed, it only shows the icons. Each item is a link when `href` is set, otherwise a button calling
 * `click`; an item with `children` opens and closes its sub menu.
 * @category element
 */
@customElement('als-side-menu')
export class AlsSideMenu {
  /** Menu items. @type {AlsSideMenuItem[]} */
  @bindable({ defaultBindingMode: bindingMode.toView })
  items = [];

  /** Accessible name of the navigation. @type {string} */
  @bindable({ defaultBindingMode: bindingMode.oneTime })
  label = 'Menu principal';

  /** Whether only the icons are displayed; by default, collapsed on a small screen (below 768px). @type {boolean} */
  @bindable({ defaultBindingMode: bindingMode.twoWay })
  collapsed = PLATFORM.global.matchMedia?.('(max-width: 767.98px)').matches ?? false;

  /** Prefix of the ids of the sub menus. @type {string} */
  id = `als-side-menu-${++instances}`;

  /**
   * Opens the sub menus of the active items.
   * @param {AlsSideMenuItem[]} items new items
   */
  itemsChanged(items) {
    for (const item of items ?? []) {
      item.expanded ??= Boolean(item.children?.some(child => child.active));
    }
  }

  /**
   * Initials replacing a missing icon in the collapsed menu: the first two letters of the label, the first one in
   * uppercase (e.g. `Do` for `documents utiles`).
   * @param {string} label label of the item
   * @returns {string} initials
   */
  initials(label) {
    const text = label.trim();
    return text.charAt(0).toUpperCase() + text.charAt(1).toLowerCase();
  }

  /**
   * Opens or closes the sub menu of an item; when the menu is collapsed, expands it with the sub menu open.
   * @param {AlsSideMenuItem} item item having children
   */
  toggle(item) {
    if (this.collapsed) {
      this.collapsed = false;
      item.expanded = true;
    } else {
      item.expanded = !item.expanded;
    }
  }
}
