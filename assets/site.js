/* Sister Friend Productions — display options.
   Loaded in <head> (not deferred) so the saved look is applied before first paint.
   Choices live in localStorage under one key and are mirrored as data-* attributes
   on <html>, which is all the stylesheet reads. */
(function () {
  'use strict';

  var KEY = 'sfp-display';
  var root = document.documentElement;

  var GROUPS = [
    {
      key: 'palette',
      legend: 'Palette',
      choices: [
        ['midnight', 'Midnight', 'Blue and apricot gold'],
        ['evergreen', 'Evergreen', 'Ink green and brass'],
        ['aubergine', 'Aubergine', 'Plum and gold'],
        ['garnet', 'Garnet', 'Curtain red and gold'],
        ['charcoal', 'Charcoal', 'Black and champagne']
      ]
    },
    {
      key: 'mode',
      legend: 'Light or dark',
      choices: [
        ['auto', 'Match device'],
        ['light', 'Light'],
        ['dark', 'Dark']
      ]
    },
    {
      key: 'text',
      legend: 'Text size',
      choices: [
        ['md', 'Standard'],
        ['lg', 'Large'],
        ['xl', 'Larger'],
        ['xxl', 'Largest']
      ]
    },
    {
      key: 'contrast',
      legend: 'Contrast',
      choices: [
        ['standard', 'Standard'],
        ['high', 'High']
      ]
    }
  ];

  // Links and saved choices from the earlier round of looks map onto today's palettes.
  var EARLIER_LOOKS = { spotlight: 'midnight', deco: 'evergreen', marquee: 'aubergine', velvet: 'garnet' };

  var TOGGLES = [
    { key: 'font', on: 'plain', label: 'Plain, easy-to-read font' },
    { key: 'links', on: 'underline', label: 'Underline every link' },
    { key: 'motion', on: 'reduce', label: 'Reduce motion' }
  ];

  function prefers(query) {
    return !!(window.matchMedia && window.matchMedia(query).matches);
  }

  // Start from what the visitor's device already asks for.
  function defaults() {
    return {
      palette: 'midnight',
      mode: 'auto',
      text: 'md',
      contrast: prefers('(prefers-contrast: more)') ? 'high' : 'standard',
      font: 'off',
      links: 'off',
      motion: prefers('(prefers-reduced-motion: reduce)') ? 'reduce' : 'off'
    };
  }

  function valid(key, value) {
    var i, j;
    for (i = 0; i < GROUPS.length; i++) {
      if (GROUPS[i].key === key) {
        for (j = 0; j < GROUPS[i].choices.length; j++) {
          if (GROUPS[i].choices[j][0] === value) return true;
        }
        return false;
      }
    }
    for (i = 0; i < TOGGLES.length; i++) {
      if (TOGGLES[i].key === key) return value === 'off' || value === TOGGLES[i].on;
    }
    return false;
  }

  function load() {
    var state = defaults();
    try {
      var saved = JSON.parse(localStorage.getItem(KEY) || '{}');
      Object.keys(state).forEach(function (key) {
        if (valid(key, saved[key])) state[key] = saved[key];
      });
      if (!saved.palette && EARLIER_LOOKS[saved.style]) state.palette = EARLIER_LOOKS[saved.style];
    } catch (e) { /* private mode or bad JSON: defaults are fine */ }
    return state;
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  // "Match device" follows the system setting; the stylesheet only reads data-theme.
  function theme() {
    if (state.mode === 'light' || state.mode === 'dark') return state.mode;
    return prefers('(prefers-color-scheme: light)') ? 'light' : 'dark';
  }

  function apply() {
    Object.keys(state).forEach(function (key) {
      root.setAttribute('data-' + key, state[key]);
    });
    root.setAttribute('data-theme', theme());
  }

  var state = load();

  // A link like ?palette=evergreen&mode=dark opens the site that way (for sharing options).
  try {
    var params = new URLSearchParams(window.location.search);
    var changed = false;
    var earlier = EARLIER_LOOKS[params.get('style')];
    if (earlier && !params.get('palette')) {
      state.palette = earlier;
      params.delete('style');
      changed = true;
    }
    ['palette', 'mode'].forEach(function (key) {
      var wanted = params.get(key);
      if (valid(key, wanted)) {
        state[key] = wanted;
        params.delete(key);
        changed = true;
      }
    });
    if (changed) {
      save();
      var rest = params.toString();
      window.history.replaceState(null, '', window.location.pathname + (rest ? '?' + rest : '') + window.location.hash);
    }
  } catch (e) { /* ignore */ }

  apply();

  // Keep "Match device" in step if the system switches while the page is open.
  try {
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', apply);
  } catch (e) { /* older browsers: picked up on next page load */ }

  // ---------- Panel ----------

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (name) {
      if (name === 'text') node.textContent = attrs[name];
      else node.setAttribute(name, attrs[name]);
    });
    (children || []).forEach(function (child) { node.appendChild(child); });
    return node;
  }

  function build(mount) {
    var inputs = [];
    var status = el('p', { 'class': 'sr-only', role: 'status', 'aria-live': 'polite' });

    function set(key, value, announcement) {
      state[key] = value;
      save();
      apply();
      sync();
      status.textContent = announcement || '';
    }

    function sync() {
      inputs.forEach(function (input) {
        var key = input.getAttribute('data-key');
        input.checked = state[key] === input.value;
      });
    }

    var toggle = el('button', {
      type: 'button',
      'class': 'display-toggle',
      'aria-expanded': 'false',
      'aria-controls': 'display-panel'
    }, [
      el('span', { 'class': 'display-toggle-icon', 'aria-hidden': 'true', text: 'Aa' }),
      el('span', { 'class': 'display-toggle-label', text: 'Display' }, [el('span', { 'class': 'sr-only', text: ' options' })])
    ]);

    var heading = el('h2', { id: 'display-heading', tabindex: '-1', text: 'Display options' });
    var panel = el('div', {
      id: 'display-panel',
      'class': 'display-panel',
      role: 'region',
      'aria-labelledby': 'display-heading',
      hidden: ''
    }, [
      heading,
      el('p', { text: 'Pick a look and make the page comfortable to read. Your choices are remembered on this device.' })
    ]);

    GROUPS.forEach(function (group) {
      var choices = el('div', { 'class': 'choices' });
      group.choices.forEach(function (choice) {
        var input = el('input', { type: 'radio', name: 'sfp-' + group.key, value: choice[0], 'data-key': group.key });
        input.addEventListener('change', function () {
          if (input.checked) set(group.key, choice[0], group.legend + ': ' + choice[1]);
        });
        inputs.push(input);
        var text = el('span', { 'class': 'choice-text' }, [el('span', { 'class': 'choice-name', text: choice[1] })]);
        if (choice[2]) text.appendChild(el('span', { 'class': 'choice-note', text: choice[2] }));
        var face = el('span', { 'class': 'choice-face' }, [text]);
        if (group.key === 'palette') {
          face.insertBefore(el('span', { 'class': 'swatch', 'data-swatch': choice[0], 'aria-hidden': 'true' }), text);
        }
        choices.appendChild(el('label', { 'class': 'choice' }, [input, face]));
      });
      panel.appendChild(el('fieldset', {}, [el('legend', { text: group.legend }), choices]));
    });

    var more = el('fieldset', {}, [el('legend', { text: 'Reading comfort' })]);
    TOGGLES.forEach(function (item) {
      var input = el('input', { type: 'checkbox', value: item.on, 'data-key': item.key });
      input.addEventListener('change', function () {
        set(item.key, input.checked ? item.on : 'off', item.label + (input.checked ? ': on' : ': off'));
      });
      inputs.push(input);
      more.appendChild(el('label', { 'class': 'toggle' }, [input, el('span', { text: item.label })]));
    });
    panel.appendChild(more);

    var reset = el('button', { type: 'button', 'class': 'btn btn-quiet', text: 'Reset' });
    var close = el('button', { type: 'button', 'class': 'btn btn-quiet', text: 'Close' });
    panel.appendChild(el('div', { 'class': 'display-actions' }, [reset, close]));
    panel.appendChild(status);

    function open(focusPanel) {
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      if (focusPanel) heading.focus();
    }

    function shut(returnFocus) {
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      if (returnFocus) toggle.focus();
    }

    toggle.addEventListener('click', function () {
      if (panel.hidden) open(false); else shut(false);
    });

    close.addEventListener('click', function () { shut(true); });

    reset.addEventListener('click', function () {
      state = defaults();
      save();
      apply();
      sync();
      status.textContent = 'Display options reset';
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !panel.hidden) shut(true);
    });

    document.addEventListener('click', function (event) {
      if (panel.hidden) return;
      if (mount.contains(event.target)) return;
      if (event.target.closest && event.target.closest('[data-open-display]')) return;
      shut(false);
    });

    mount.appendChild(toggle);
    mount.appendChild(panel);
    sync();

    // Buttons elsewhere on the page that open the panel.
    Array.prototype.forEach.call(document.querySelectorAll('[data-open-display]'), function (button) {
      button.hidden = false;
      button.addEventListener('click', function () {
        open(true);
        heading.scrollIntoView({ block: 'center' });
      });
    });

    // Footer links: switch in place; the href still works as a shareable link.
    [['palette', 'Palette'], ['mode', 'Light or dark']].forEach(function (pair) {
      var attr = 'data-set-' + pair[0];
      Array.prototype.forEach.call(document.querySelectorAll('a[' + attr + ']'), function (link) {
        link.addEventListener('click', function (event) {
          var value = link.getAttribute(attr);
          if (!valid(pair[0], value)) return;
          event.preventDefault();
          set(pair[0], value, pair[1] + ': ' + link.textContent);
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var mount = document.querySelector('[data-display-options]');
    if (mount) build(mount);
  });
})();
