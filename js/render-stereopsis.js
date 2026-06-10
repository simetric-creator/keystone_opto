window.OptievalRenderers = window.OptievalRenderers || {};

const SHAPE_SVG = {
  star:   `<svg width="22" height="22" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#1a2433"/></svg>`,
  circle: `<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1a2433"/></svg>`,
  heart:  `<svg width="22" height="22" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="#1a2433"/></svg>`,
  square: `<svg width="22" height="22" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" fill="#1a2433"/></svg>`,
  plus:   `<svg width="22" height="22" viewBox="0 0 24 24"><rect x="2" y="9" width="20" height="6" rx="2" fill="#1a2433"/><rect x="9" y="2" width="6" height="20" rx="2" fill="#1a2433"/></svg>`,
};

window.OptievalRenderers.renderStereopsis = function renderStereopsis(test) {
  const levels = (test && test.figureLevels) || [
    { shape: 'square', label: 'Cuadrado' },
    { shape: 'heart',  label: 'Corazón' },
    { shape: 'plus',   label: 'Cruz' },
    { shape: 'star',   label: 'Estrella' },
    { shape: 'plus',   label: 'Cruz' },
  ];

  const items = levels.map((level, idx) => `
    <label class="stereo-option" id="stereo-${test.id}-${idx}">
      <input type="checkbox" name="stereo-${test.id}" value="${idx}" data-idx="${idx}" />
      <span class="shape-wrapper" id="sw-${test.id}-${idx}">
        ${SHAPE_SVG[level.shape] || ''}
      </span>
      <span class="stereo-shape-label">${level.label || ''}</span>
    </label>
  `).join('');

  return `
    <div class="stereo-row">
      ${items}
    </div>
    <div class="stereo-no-response">
      <label class="color-toggle" id="stereo-no-resp-${test.id}">
        <input type="checkbox" name="stereo-no-resp-${test.id}" />
        No responde
      </label>
    </div>
    <p class="acuity-note">Marque cada figura que vea en 3D. Criterio de pase: marcar las 5 figuras.</p>
  `;
};
