/* @ds-bundle: {"format":4,"namespace":"SK","components":[{"name":"Button"},{"name":"TextLink"},{"name":"Tag"},{"name":"AttributionBadge"},{"name":"SiteHeader"},{"name":"SectionHeader"},{"name":"ServiceCard"},{"name":"ProjectCard"},{"name":"ProcessFlow"},{"name":"MetricCard"},{"name":"Accordion"},{"name":"Field"},{"name":"Checkbox"},{"name":"FormAlert"},{"name":"CtaBand"},{"name":"Icon"}]} */
(function () {
  var React = window.React, h = React.createElement, useState = React.useState, useId = React.useId || function () { return 'sk' + Math.random().toString(36).slice(2, 8); };
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }

  /* Icons: 24px grid, 1.5 stroke, round caps (Lucide-compatible spec). */
  var P = {
    'arrow-right': 'M5 12h14M13 6l6 6-6 6',
    'arrow-up-right': 'M7 17L17 7M8 7h9v9',
    'check': 'M5 12.5l4.5 4.5L19 7.5',
    'plus': 'M12 5v14M5 12h14',
    'menu': 'M4 7h16M4 12h16M4 17h16',
    'close': 'M6 6l12 12M18 6L6 18',
    'alert': 'M12 8v5M12 16.5v.01M10.3 3.9L2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
    'info': 'M12 11v6M12 7.5v.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
    'check-circle': 'M8.5 12.5l2.5 2.5 4.5-5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
    'user': 'M20 21a8 8 0 0 0-16 0M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    'briefcase': 'M3 8h18v12H3zM8 8V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M3 13h18',
    'building': 'M4 21V4h11v17M15 9h5v12M2 21h20M8 8h3M8 12h3M8 16h3',
    'clock': 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z'
  };
  function Icon(p) {
    var size = p.size === 'sm' ? 'sk-icon-sm' : 'sk-icon';
    return h('svg', { className: cx(size, p.className), viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': p.label ? undefined : 'true', role: p.label ? 'img' : undefined, 'aria-label': p.label },
      h('path', { d: P[p.name] || '' }));
  }
  function Spinner() {
    return h('svg', { className: 'sk-icon sk-spin', viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' },
      h('circle', { cx: 12, cy: 12, r: 9, stroke: 'currentColor', strokeOpacity: .3, strokeWidth: 2 }),
      h('path', { d: 'M21 12a9 9 0 0 0-9-9', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' }));
  }

  function Button(p) {
    var variant = p.variant || 'primary', size = p.size || 'md';
    var disabled = p.disabled || p.loading;
    var cls = cx('sk-btn', 'sk-btn-' + variant, size === 'lg' && 'sk-btn-lg', p.className);
    var kids = [p.loading ? h(Spinner, { key: 's' }) : null, h('span', { key: 'l' }, p.loading ? (p.loadingLabel || 'Sending…') : p.children),
      !p.loading && p.icon ? h(Icon, { key: 'i', name: p.icon, size: 'sm' }) : null];
    var a = { className: cls, 'aria-busy': p.loading ? 'true' : undefined, onClick: disabled ? function (e) { e.preventDefault(); } : p.onClick };
    if (p.href) { a.href = disabled ? undefined : p.href; a['aria-disabled'] = disabled ? 'true' : undefined; return h('a', a, kids); }
    a.type = p.type || 'button'; a['aria-disabled'] = disabled ? 'true' : undefined;
    return h('button', a, kids);
  }

  function TextLink(p) {
    var ext = !!p.external;
    return h('a', { className: cx('sk-link', p.standalone && 'sk-link-standalone', p.className), href: p.href || '#', target: ext ? '_blank' : undefined, rel: ext ? 'noopener noreferrer' : undefined, 'data-external': ext ? '' : undefined, onClick: p.onClick },
      p.children,
      ext ? h('span', { className: 'sk-sr' }, ' (opens in a new tab)') : null,
      p.standalone || ext ? h(Icon, { name: ext ? 'arrow-up-right' : 'arrow-right', size: 'sm' }) : null);
  }

  function Tag(p) {
    return h('span', { className: cx('sk-tag', p.tone === 'signal' && 'sk-tag-signal') }, p.icon ? h(Icon, { name: p.icon, size: 'sm' }) : null, p.children);
  }

  var ATTR = { independent: ['user', 'Independent build'], client: ['briefcase', 'Client work'], employer: ['building', 'Team / employer project'] };
  function AttributionBadge(p) {
    var a = ATTR[p.relationship] || ATTR.independent;
    return h('span', { className: 'sk-tag' }, h(Icon, { name: a[0], size: 'sm' }), h('span', { className: 'sk-sr' }, 'Relationship: '), p.label || a[1]);
  }

  function SectionHeader(p) {
    var H = 'h' + (p.level || 2);
    return h('header', { className: cx('sk-sh', p.align === 'center' && 'sk-sh-center') },
      p.eyebrow ? h('p', { className: 'sk-eyebrow' }, p.eyebrow) : null,
      h(H, null, p.title),
      p.lead ? h('p', { className: 'sk-lead' }, p.lead) : null,
      p.action || null);
  }

  function SiteHeader(p) {
    var st = useState(!!p.defaultOpen), open = st[0], setOpen = st[1];
    var id = useId();
    var links = p.links || [{ label: 'Services', href: '#' }, { label: 'Work', href: '#' }, { label: 'Process', href: '#' }, { label: 'About', href: '#' }];
    var current = p.current;
    function item(l, cls) { return h('li', { key: l.label }, h('a', { className: cls, href: l.href, 'aria-current': l.label === current ? 'page' : undefined }, l.label)); }
    return h('div', null,
      h('header', { className: 'sk-header', 'data-compact': p.compact ? 'true' : undefined },
        h('a', { className: 'sk-wordmark sk-focusable', href: '#', 'aria-label': 'eaSKy Technology Studio — home' }, h('img', { src: p.logoSrc || '../../assets/easky-logo-transparent.png', alt: 'eaSKy Technology Studio' })),
        h('nav', { className: 'sk-nav', 'aria-label': 'Primary' },
          h('ul', null, links.map(function (l) { return item(l); })),
          h(Button, { href: '#', className: 'sk-nav-cta' }, p.ctaLabel || 'Start a Project'),
          h('button', { className: 'sk-menu-btn', type: 'button', 'aria-expanded': open ? 'true' : 'false', 'aria-controls': id, onClick: function () { setOpen(!open); } },
            h(Icon, { name: open ? 'close' : 'menu' }), h('span', { className: 'sk-sr' }, open ? 'Close menu' : 'Open menu')))),
      p.compact ? h('div', { className: 'sk-mobile-panel', id: id, 'data-open': open ? 'true' : 'false', hidden: !open },
        h('ul', null, links.map(function (l) { return item(l, 'sk-mlink sk-focusable'); })),
        h(Button, { href: '#', size: 'lg' }, p.ctaLabel || 'Start a Project')) : null);
  }

  function ServiceCard(p) {
    return h('article', { className: 'sk-card sk-svc' },
      h('div', { className: 'sk-svc-head' }, h('span', { className: 'sk-eyebrow' }, p.index), p.tag ? h(Tag, { tone: 'signal' }, p.tag) : null),
      h('h3', null, h('a', { className: 'sk-card-link sk-focusable', href: p.href || '#' }, p.title)),
      h('p', null, p.summary),
      p.deliverables ? h('ul', { 'aria-label': 'Deliverables' }, p.deliverables.map(function (d) { return h('li', { key: d }, h(Icon, { name: 'check', size: 'sm' }), d); })) : null,
      h('div', { className: 'sk-svc-foot' }, h('span', { className: 'sk-link sk-link-standalone', 'aria-hidden': 'true' }, p.linkLabel || 'Explore service', h(Icon, { name: 'arrow-right', size: 'sm' }))));
  }

  function ProjectCard(p) {
    return h('article', { className: 'sk-card sk-proj' },
      h('div', { className: 'sk-proj-cover' }, p.image ? h('img', { src: p.image, alt: p.imageAlt || '', loading: 'lazy', width: 1600, height: 1000 }) : (p.cover || null)),
      h('div', { className: 'sk-proj-body' },
        h('div', { className: 'sk-meta' }, [p.type, p.year].filter(Boolean).join(' · ')),
        h('h3', null, h('a', { className: 'sk-card-link sk-focusable', href: p.href || '#' }, p.title)),
        h('p', null, p.summary),
        h('div', { className: 'sk-proj-foot' },
          h(AttributionBadge, { relationship: p.relationship, label: p.relationshipLabel }),
          p.liveUrl ? h(TextLink, { href: p.liveUrl, external: true }, 'Visit live site') : null)));
  }

  function ProcessFlow(p) {
    var steps = p.steps || [];
    return h('div', { className: 'sk-flow-wrap' },
      h('ol', { className: cx('sk-flow', p.orientation === 'vertical' && 'sk-flow-vertical'), style: { '--sk-steps': steps.length }, 'aria-label': p.label || 'Delivery process' },
        steps.map(function (s, i) {
          return h('li', { key: s.title, className: 'sk-step', 'aria-current': p.current === i ? 'step' : undefined },
            h('span', { className: 'sk-step-node', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
            h('span', { className: 'sk-eyebrow' }, 'Stage ' + (i + 1)),
            h('h4', null, s.title),
            s.text ? h('p', null, s.text) : null);
        })));
  }

  function MetricCard(p) {
    return h('figure', { className: 'sk-card sk-metric', style: { margin: 0 } },
      h('div', { className: 'sk-metric-value' }, p.value),
      h('figcaption', null, h('div', { className: 'sk-metric-label' }, p.label), p.context ? h('p', null, p.context) : null),
      p.source ? h('div', { className: 'sk-metric-src sk-meta' }, h(Icon, { name: 'check-circle', size: 'sm' }), p.source) : null);
  }

  function Accordion(p) {
    var st = useState(p.defaultOpen != null ? [p.defaultOpen] : []), open = st[0], setOpen = st[1];
    var base = useId();
    var H = 'h' + (p.headingLevel || 3);
    return h('div', { className: 'sk-acc' }, (p.items || []).map(function (it, i) {
      var isOpen = open.indexOf(i) > -1, tid = base + 't' + i, pid = base + 'p' + i;
      return h('div', { className: 'sk-acc-item', key: i },
        h(H, null, h('button', { id: tid, className: 'sk-acc-trigger', type: 'button', 'aria-expanded': isOpen ? 'true' : 'false', 'aria-controls': pid,
          onClick: function () { setOpen(isOpen ? open.filter(function (x) { return x !== i; }) : open.concat(i)); } }, h('span', null, it.question), h(Icon, { name: 'plus' }))),
        h('div', { id: pid, role: 'region', 'aria-labelledby': tid, className: 'sk-acc-panel', hidden: !isOpen }, it.answer));
    }));
  }

  function Field(p) {
    var auto = useId(), id = p.id || auto, hid = id + '-hint', eid = id + '-err';
    var desc = [p.hint && hid, p.error && eid].filter(Boolean).join(' ') || undefined;
    var common = { id: id, name: p.name, className: 'sk-input', required: p.required, disabled: p.disabled, placeholder: p.placeholder, defaultValue: p.defaultValue, autoComplete: p.autoComplete, 'aria-invalid': p.error ? 'true' : undefined, 'aria-describedby': desc };
    var control = p.as === 'textarea' ? h('textarea', common)
      : p.as === 'select' ? h('select', common, [h('option', { key: '_', value: '' }, p.placeholder || 'Select an option')].concat((p.options || []).map(function (o) { return h('option', { key: o, value: o }, o); })))
      : h('input', Object.assign({ type: p.type || 'text' }, common));
    return h('div', { className: 'sk-field' },
      h('label', { className: 'sk-label', htmlFor: id }, p.label, p.required ? null : h('span', { className: 'sk-opt' }, ' (optional)')),
      p.hint ? h('p', { className: 'sk-hint', id: hid }, p.hint) : null,
      control,
      p.error ? h('p', { className: 'sk-error', id: eid }, h(Icon, { name: 'alert', size: 'sm' }), p.error) : null);
  }

  function Checkbox(p) {
    var auto = useId(), id = p.id || auto, eid = id + '-err';
    return h('div', { className: 'sk-check' },
      h('input', { type: 'checkbox', id: id, name: p.name, defaultChecked: p.defaultChecked, required: p.required, 'aria-invalid': p.error ? 'true' : undefined, 'aria-describedby': p.error ? eid : undefined }),
      h('label', { htmlFor: id }, p.children),
      p.error ? h('p', { className: 'sk-error', id: eid }, h(Icon, { name: 'alert', size: 'sm' }), p.error) : null);
  }

  var ALERT = { success: 'check-circle', error: 'alert', info: 'info' };
  function FormAlert(p) {
    var tone = p.tone || 'info';
    return h('div', { className: 'sk-alert sk-alert-' + tone, role: tone === 'error' ? 'alert' : 'status', tabIndex: p.focusable ? -1 : undefined },
      h(Icon, { name: ALERT[tone] }),
      h('div', null, h('p', { className: 'sk-alert-title' }, p.title), p.children ? h('div', { className: 'sk-alert-body' }, p.children) : null));
  }

  function CtaBand(p) {
    return h('div', { className: 'sk-cta-wrap', 'data-theme': p.theme || 'dark' },
      h('section', { className: 'sk-cta', 'aria-labelledby': 'sk-cta-h' },
        h('div', null, h('p', { className: 'sk-eyebrow' }, p.eyebrow || 'Next step'), h('h2', { id: 'sk-cta-h' }, p.title), p.text ? h('p', null, p.text) : null),
        h('div', { className: 'sk-cta-actions' },
          h(Button, { href: p.primaryHref || '#', size: 'lg', icon: 'arrow-right' }, p.primaryLabel || 'Start a Project'),
          p.secondaryLabel ? h(Button, { href: p.secondaryHref || '#', size: 'lg', variant: 'secondary' }, p.secondaryLabel) : null)));
  }

  window.SK = Object.assign(window.SK || {}, { Button: Button, TextLink: TextLink, Tag: Tag, AttributionBadge: AttributionBadge, SiteHeader: SiteHeader, SectionHeader: SectionHeader, ServiceCard: ServiceCard, ProjectCard: ProjectCard, ProcessFlow: ProcessFlow, MetricCard: MetricCard, Accordion: Accordion, Field: Field, Checkbox: Checkbox, FormAlert: FormAlert, CtaBand: CtaBand, Icon: Icon });
})();
