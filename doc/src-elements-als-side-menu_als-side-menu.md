# Module `elements/als-side-menu/als-side-menu`

![category:element](https://img.shields.io/badge/category-element-3b631b.svg?style=flat-square)



[Source file](../src/elements/als-side-menu/als-side-menu.js)

# Class `AlsSideMenu`

Implements the **&#x60;als-side-menu&#x60; custom element** that displays a navigation menu beside the page content, which it
never covers: collapsed, it only shows the icons. Each item is a link when &#x60;href&#x60; is set, otherwise a button calling
&#x60;click&#x60;; an item with &#x60;children&#x60; opens and closes its sub menu.

## Methods

### `itemsChanged(items)`

![modifier: public](images/badges/modifier-public.png)

Opens the sub menus of the active items.

Parameters | Type | Description
--- | --- | ---
__items__ | `Array.<AlsSideMenuItem>` | *new items*

---

### `initials(label) ► string`

![modifier: public](images/badges/modifier-public.png)

Initials replacing a missing icon in the collapsed menu: the first two letters of the label, the first one in
uppercase (e.g. &#x60;Do&#x60; for &#x60;documents utiles&#x60;).

Parameters | Type | Description
--- | --- | ---
__label__ | `string` | *label of the item*
__*return*__ | `string` | *initials*

---

### `toggle(item)`

![modifier: public](images/badges/modifier-public.png)

Opens or closes the sub menu of an item; when the menu is collapsed, expands it with the sub menu open.

Parameters | Type | Description
--- | --- | ---
__item__ | `AlsSideMenuItem` | *item having children*

---

## Members

Name | Type | Description
--- | --- | ---
__items__ | `AlsSideMenuItem[]` | *Menu items. @type {AlsSideMenuItem[]}*
__label__ | `string` | *Accessible name of the navigation. @type {string}*
__collapsed__ | `boolean` | *Whether only the icons are displayed; by default, collapsed on a small screen (below 768px). @type {boolean}*
__id__ | `string` | *Prefix of the ids of the sub menus. @type {string}*
