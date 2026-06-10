window.OptievalRenderers = window.OptievalRenderers || {};

window.OptievalRenderers.renderCampimetroVertical = function renderCampimetroVertical(test) {
  const positions = test.positions || [];
  const groups = [
    { title: 'Ojo Izquierdo', keys: ['izq_arriba', 'izq_abajo'] },
    { title: 'Ojo Derecho', keys: ['der_arriba', 'der_abajo'] },
  ];

  const bulbSvg = `
    <svg class="campi-vert-bulb" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

  const posMap = Object.fromEntries(positions.map(p => [p.key, p]));

  const groupsHtml = groups.map(group => {
    const items = group.keys.map(key => {
      const pos = posMap[key];
      if (!pos) return '';
      return `
        <label class="campi-vert-item" id="cv-${test.id}-${key}">
          <input type="checkbox" name="campi-vert-${test.id}" value="${key}" data-key="${key}" />
          <span class="campi-vert-check"></span>
          <span class="campi-vert-label">${pos.label}</span>
          ${bulbSvg}
        </label>
      `;
    }).join('');

    return `
      <div class="campi-vert-group">
        <div class="campi-vert-group-title">${group.title}</div>
        <div class="campi-vert-items">${items}</div>
      </div>
    `;
  }).join('');

  return `
    <div class="campi-vert-grid">
      ${groupsHtml}
    </div>
    <div class="campi-vert-none-row">
      <label class="color-toggle" id="campi-vert-none-${test.id}">
        <input type="checkbox" name="campi-vert-none-${test.id}" />
        Ninguna de las anteriores
      </label>
    </div>
    <p class="acuity-note">Criterio de pase: marcar las 4 luces periféricas (arriba y abajo, izquierda y derecha).</p>
  `;
};
