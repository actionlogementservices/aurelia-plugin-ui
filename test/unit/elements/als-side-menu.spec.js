import { StageComponent } from 'aurelia-testing';
import { bootstrap } from 'aurelia-bootstrapper';
import { PLATFORM } from 'aurelia-pal';

const flush = () => new Promise(resolve => setTimeout(resolve));

describe('als-side-menu', () => {
  let component;
  let model;
  const contact = jest.fn();

  beforeEach(async () => {
    model = {
      collapsed: false,
      items: [
        { label: 'Accueil', icon: 'bi bi-house', href: '#accueil', active: true, id: 'menu-accueil' },
        {
          label: 'Mes besoins',
          icon: 'bi bi-people',
          children: [
            { label: 'Recrutement', icon: 'fa-solid fa-user', href: '#recrutement', id: 'menu-recrutement' },
            { label: 'Logement', click: jest.fn() }
          ]
        },
        { label: 'Contact', icon: 'bi bi-chat', click: contact }
      ]
    };
    component = StageComponent.withResources([PLATFORM.moduleName('elements/als-side-menu/als-side-menu')])
      .inView('<als-side-menu items.bind="items" collapsed.bind="collapsed"></als-side-menu>')
      .boundTo(model);
    await component.create(bootstrap);
  });

  afterEach(() => component.dispose());

  /** @returns {HTMLElement[]} the first level items */
  const items = () => [...document.querySelectorAll('.als-side-menu > ul > li > .nav-link')];

  test('a named navigation: a link, a sub menu toggle and an action button, the current page marked', () => {
    expect(document.querySelector('nav').getAttribute('aria-label')).toBe('Menu principal');
    const [link, parent, action] = items();
    expect(link.tagName).toBe('A');
    expect(link.getAttribute('href')).toBe('#accueil');
    expect(link.getAttribute('aria-current')).toBe('page');
    expect([...link.querySelector('i').classList]).toEqual(expect.arrayContaining(['bi', 'bi-house']));
    expect(link.id).toBe('menu-accueil');
    expect(parent.tagName).toBe('BUTTON');
    expect(action.tagName).toBe('BUTTON');
    expect(action.hasAttribute('aria-current')).toBe(false);
    expect(action.hasAttribute('id')).toBe(false);
    // expanded: the label is visible, no tooltip (and no "null" one)
    expect(items().some(item => item.hasAttribute('title'))).toBe(false);

    action.click();
    expect(contact).toHaveBeenCalledTimes(1);
  });

  test('a sub menu is a disclosure', async () => {
    const parent = items()[1];
    const sub = document.getElementById(parent.getAttribute('aria-controls'));
    expect(parent.getAttribute('aria-expanded')).toBe('false');
    // closed: hidden by als-side-menu.css once its animation is over
    expect(sub.classList).not.toContain('open');
    const [link, action] = sub.querySelectorAll('.nav-link');
    expect(link.tagName).toBe('A');
    expect(link.id).toBe('menu-recrutement');
    expect([...link.querySelector('i').classList]).toEqual(expect.arrayContaining(['fa-solid', 'fa-user']));
    expect(action.tagName).toBe('BUTTON');
    expect(action.querySelector('i')).toBeNull();

    parent.click();
    await flush();
    expect(parent.getAttribute('aria-expanded')).toBe('true');
    expect(sub.classList).toContain('open');

    parent.click();
    await flush();
    expect(parent.getAttribute('aria-expanded')).toBe('false');
  });

  test('the sub menu of the current page is open', async () => {
    model.items = [{ label: 'Mes besoins', children: [{ label: 'Recrutement', href: '#r', active: true }] }];
    await flush();
    expect(items()[0].getAttribute('aria-expanded')).toBe('true');
  });

  test('collapsed: the icons only, the labels, clipped, staying the accessible names', async () => {
    const toggle = document.querySelector('.als-side-menu-toggle');
    expect(toggle.getAttribute('aria-label')).toBe('Réduire le menu');
    toggle.click();
    await flush();
    expect(model.collapsed).toBe(true);
    expect(toggle.getAttribute('aria-label')).toBe('Déplier le menu');
    expect(document.querySelector('nav').classList).toContain('collapsed');
    for (const item of items()) {
      const label = item.querySelector('.als-side-menu-label');
      expect(label.hasAttribute('aria-hidden')).toBe(false);
      expect(item.getAttribute('title')).toBe(label.textContent);
    }
  });

  test('collapsed: the first two letters of the label, the first one in uppercase, replace a missing icon', async () => {
    expect(document.querySelector('.als-side-menu-initial')).toBeNull();
    model.items = [
      { label: 'CONTACT', href: '#contact' },
      { label: ' documents utiles', href: '#documents' }
    ];
    model.collapsed = true;
    await flush();
    const initial = items()[0].querySelector('.als-side-menu-initial');
    expect(initial.textContent.trim()).toBe('Co');
    expect(items()[1].querySelector('.als-side-menu-initial').textContent.trim()).toBe('Do');
    expect(initial.getAttribute('aria-hidden')).toBe('true');
  });

  test('collapsed: a sub menu toggle expands the menu with the sub menu open', async () => {
    model.collapsed = true;
    await flush();
    const parent = items()[1];
    expect(parent.getAttribute('aria-expanded')).toBe('false');

    expect(document.getElementById(parent.getAttribute('aria-controls')).classList).not.toContain('open');

    parent.click();
    await flush();
    expect(model.collapsed).toBe(false);
    expect(parent.getAttribute('aria-expanded')).toBe('true');
  });
});
