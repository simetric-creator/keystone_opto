/**
 * ============================================================
 *  OPTIEVAL — SISTEMA DE PUNTUACIÓN
 *  Archivo: js/scoring.js
 * ============================================================
 *
 *  ¿CÓMO CAMBIAR LOS PUNTAJES?
 *  ───────────────────────────
 *  Cada prueba tiene un objeto de puntuación. Modifica los
 *  valores numéricos según los criterios del consultorio.
 *
 *  Las claves de cada objeto corresponden al valor que el
 *  usuario selecciona, y el valor es el puntaje asignado.
 *
 *  PUNTAJE MÁXIMO TOTAL ACTUAL: 100 puntos
 *  (distribuidos entre las 12 pruebas)
 * ============================================================
 */

window.SCORING = {
  // ============================================================
  // CRITERIOS DE PASA / NO PASA (EDITABLE)
  // ============================================================
  passFail: {
    acuityMinPointsToPass: 6,        // 0-8 por prueba
    phoriasGreenRange: [1.5, 6.5],   // ✅ PASA si Verde (horizontal) está en este rango
    phoriasRedRange: [3.5, 5.5],     // ✅ PASA si Roja (vertical) está en este rango
    stereopsisMinPointsToPass: 10,    // 0-10 por prueba
    campoMinYesToPass: 8,            // ✅ PASA solo si Sí = 8/8 (Campímetro Horizontal)
    campimetroVerticalMinToPass: 4,  // ✅ PASA solo si marca las 4 luces
    encandilamientoMinFilaToPass: 2, // ✅ PASA si lee fila 1 o 2 (20/20 o 20/25)
  },

  // ============================================================
  // Mapa Snellen (solo para mostrar en resumen)
  // ============================================================
  snellenMap: {
    A_1: '20/20',
    B_1: '20/25',
    C_1: '20/30',
    A_2: '20/40',
    B_2: '20/50',
    C_2: '20/60',
    A_3: '20/70',
    B_3: '20/100',
    C_3: '20/200',
    NR:  'N/R',
  },

  /**
   * PRUEBAS 1, 2, 3 — Agudeza visual lejana (OD, OI, AO)
   * PRUEBAS 8, 9, 10 — Agudeza visual cercana (OD, OI, AO)
   *
   * Formato: "columna_fila" → puntaje
   *   A_1 = columna A, fila 1 (6 dígitos, visión más fina)
   *   A_2 = columna A, fila 2 (intermedio)
   *   A_3 = columna A, fila 3 (pocos dígitos, visión gruesa)
   *
   * Lógica: Fila 1 = mejor agudeza → más puntos
   *         Fila 3 = menor agudeza → menos puntos
   *
   * Puntaje máximo por prueba de agudeza: ~8 pts
   * (6 pruebas × 8 = 48 pts totales de agudeza)
   */
  acuity: {
    A_1: 8,   // Columna A – Fila 1 (6 dígitos, agudeza óptima)
    A_2: 5,   // Columna A – Fila 2 (agudeza media)
    A_3: 2,   // Columna A – Fila 3 (agudeza baja)
    B_1: 7,   // Columna B – Fila 1
    B_2: 4,   // Columna B – Fila 2
    B_3: 1,   // Columna B – Fila 3
    C_1: 6,   // Columna C – Fila 1
    C_2: 3,   // Columna C – Fila 2
    C_3: 0,   // Columna C – Fila 3 (agudeza mínima)
    NR: 0,    // No responde
  },

  /**
   * PRUEBA 4 — Phorias lejanas
   * PRUEBA 11 — Phorias cercanas
   *
   * Puntuación basada en la desviación del punto neutro.
   * En foria normal: línea horizontal verde ≈ 0, vertical roja ≈ 0
   *
   * Formato: valor seleccionado → puntaje
   * Nota: A mayor desviación del 0, menor puntaje.
   *
   * Puntaje máximo por prueba de phorias: 5 pts
   * (2 pruebas × 5 = 10 pts totales de phorias)
   */
  phorias: {
    '0.0': 5,
    '0.5': 5,
    '1.0': 4,
    '1.5': 4,
    '2.0': 3,
    '2.5': 3,
    '3.0': 2,
    '3.5': 2,
    '4.0': 1,
    '4.5': 1,
    '5.0': 0,
    '5.5': 0,
    '6.0': 0,
    '6.5': 0,
    '7.0': 0,
    '7.5': 0,
    '8.0': 0,
    '8.5': 0,
  },

  /**
   * PRUEBA 5 — Estereopsis
   *
   * El candidato marca las figuras que ve en 3D (5 figuras en una fila).
   * PASA solo si marca las 5 figuras (10 pts).
   *
   * pointsPerSeen: puntos por cada figura marcada
   * totalFigures:  cantidad total de figuras
   *
   * Puntaje máximo: 10 pts (2 × 5 figuras)
   */
  stereopsis: {
    totalFigures: 5,
    pointsPerSeen: 2,
    // Compatibilidad con modelo anterior (5 filas con radios)
    correctAnswers: [0, 1, 2, 3, 4],
    pointsCorrect:  2,
    pointsAny:      1,
    pointsNone:     0,
  },

  /**
   * PRUEBA 6 — Discriminación al color
   *
   * Números correctos en los círculos de Ishihara.
   * Si el candidato los identifica = puntaje.
   *
   * totalCircles: cantidad total de círculos
   * pointsPerCircle: puntos por cada número correcto identificado
   *
   * Puntaje máximo: 12 pts (2 × 6 círculos)
   */
  colorDiscrimination: {
    totalCircles: 6,
    pointsPerCircle: 2,
    // Fila 1: círculos 0,1,2 (números 32,79,23) — mínimo 2 correctos
    // Fila 2: círculos 3,4,5 (números 92,56,63) — mínimo 2 correctos
    // PASA solo si: fila1 >= 2 Y fila2 >= 2 (total mínimo 4)
    minPerRow: 2,
    requireAllToPass: false,
  },

  /**
   * PRUEBA 7 — Campímetro Horizontal
   *
   * Por cada ángulo donde el candidato responde "Sí" (ve la luz) = puntos.
   * Hay 8 ángulos en total (4 izquierda, 4 derecha).
   *
   * pointsPerYes: puntos por cada "Sí"
   *
   * Puntaje máximo: 8 pts (1 × 8 ángulos)
   */
  campoVisual: {
    pointsPerYes: 1,
  },

  /**
   * PRUEBA 14 — Campímetro Vertical
   *
   * PASA solo si marca las 4 posiciones periféricas.
   */
  campimetroVertical: {
    totalPositions: 4,
    pointsPerYes: 1,
  },

  /**
   * PRUEBA 12 — Encandilamiento
   *
   * Puntaje según fila leída (Snellen: 20/20, 20/25, 20/30).
   * El tiempo se registra pero no afecta el puntaje ni el pase.
   */
  encandilamiento: {
    filaScores: {
      1: 8,  // 20/20
      2: 6,  // 20/25
      3: 4,  // 20/30
    },
    snellenByFila: {
      1: '20/20',
      2: '20/25',
      3: '20/30',
    },
    timeLabels: {
      'menos5': '5 o menos segundos',
      '6y7':    '6 y 7 segundos',
      'mas8':   '8 o más segundos',
    },
  },

};

/**
 * ============================================================
 *  FUNCIÓN GLOBAL: calcularPuntajeTotal()
 *  Calcula el puntaje total a partir de las respuestas.
 *  Devuelve: { total, maxTotal, breakdown[] }
 * ============================================================
 */
window.calcularPuntajeTotal = function(answers) {
  const S   = window.SCORING;
  let total = 0;
  let maxTotal = 0;
  const breakdown = [];

  const pruebasAcuity = [
    { id: 1, label: 'Prueba 1 – AV Lejana OD' },
    { id: 2, label: 'Prueba 2 – AV Lejana OI' },
    { id: 3, label: 'Prueba 3 – AV Lejana AO' },
    { id: 8, label: 'Prueba 8 – AV Cercana OD' },
    { id: 9, label: 'Prueba 9 – AV Cercana OI' },
    { id: 10, label: 'Prueba 10 – AV Cercana AO' },
    { id: 13, label: 'Prueba 13 – Visión Nocturna' },
  ];

  pruebasAcuity.forEach(({ id, label }) => {
    const ans = answers[id];
    let pts = 0;
    if (ans) {
      const key = (ans.noResponse || ans.col === 'NR') ? 'NR' : `${ans.col}_${ans.row}`;
      pts = S.acuity[key] ?? 0;
    }
    total += pts;
    maxTotal += 8;
    breakdown.push({ testId: id, name: label, score: pts, max: 8 });
  });

  // Phorias (prueba 4)
  {
    const ans = answers[4];
    let pts = 0;
    if (ans) {
      const hScore = S.phorias[ans.horizontal] ?? 0;
      const vScore = S.phorias[ans.vertical]   ?? 0;
      pts = Math.round((hScore + vScore) / 2);
    }
    total += pts;
    maxTotal += 5;
    breakdown.push({ testId: 4, name: 'Prueba 4 – Phorias Lejanas', score: pts, max: 5 });
  }

  // Estereopsis (prueba 5)
  {
    const ans = answers[5];
    let pts = 0;
    if (ans) {
      if (ans.noResponse) {
        pts = 0;
      } else if (ans.seen && Array.isArray(ans.seen)) {
        pts = ans.seen.filter(Boolean).length * S.stereopsis.pointsPerSeen;
      } else if (Array.isArray(ans)) {
        // Compatibilidad con modelo anterior (5 filas con radios)
        ans.forEach((sel, rowIdx) => {
          const correct = S.stereopsis.correctAnswers[rowIdx];
          if (sel === -1) pts += S.stereopsis.pointsNone;
          else if (sel === correct) pts += S.stereopsis.pointsCorrect;
          else pts += S.stereopsis.pointsAny;
        });
      }
    }
    total += pts;
    maxTotal += 10;
    breakdown.push({ testId: 5, name: 'Prueba 5 – Estereopsis', score: pts, max: 10 });
  }

  // Discriminación al color (prueba 6)
  {
    const ans = answers[6];
    let pts = 0;
    if (ans) {
      const model = Array.isArray(ans) ? { seen: ans, other: false, noResponse: false } : ans;
      const identified = (model.seen || []).filter(v => v === true).length;
      const hasOther = !!model.other;
      const hasNoResp = !!model.noResponse;

      const fila1 = [model.seen[0], model.seen[1], model.seen[2]].filter(Boolean).length;
      const fila2 = [model.seen[3], model.seen[4], model.seen[5]].filter(Boolean).length;
      const passColor = fila1 >= S.colorDiscrimination.minPerRow && fila2 >= S.colorDiscrimination.minPerRow;
      pts = passColor ? (S.colorDiscrimination.totalCircles * S.colorDiscrimination.pointsPerCircle) : 0;
    }
    total += pts;
    maxTotal += 12;
    breakdown.push({ testId: 6, name: 'Prueba 6 – Discriminación Color', score: pts, max: 12 });
  }

  // Campímetro Horizontal (prueba 7)
  {
    const ans = answers[7];
    let pts = 0;
    if (ans) {
      if (Array.isArray(ans)) {
        ans.forEach(resp => { if (resp === 'si') pts += S.campoVisual.pointsPerYes; });
      } else {
        ['izquierda', 'derecha'].forEach(side => {
          const sideAnswers = ans[side] || {};
          Object.values(sideAnswers).forEach(resp => {
            if (resp === 'si') pts += S.campoVisual.pointsPerYes;
          });
        });
      }
    }
    total += pts;
    maxTotal += 8;
    breakdown.push({ testId: 7, name: 'Prueba 7 – Campímetro Horizontal', score: pts, max: 8 });
  }

  // Campímetro Vertical (prueba 14)
  {
    const ans = answers[14];
    let pts = 0;
    if (ans && !ans.none && Array.isArray(ans.seen)) {
      pts = ans.seen.filter(Boolean).length * S.campimetroVertical.pointsPerYes;
    }
    total += pts;
    maxTotal += S.campimetroVertical.totalPositions;
    breakdown.push({ testId: 14, name: 'Prueba 14 – Campímetro Vertical', score: pts, max: S.campimetroVertical.totalPositions });
  }

  // Phorias cercanas (prueba 11)
  {
    const ans = answers[11];
    let pts = 0;
    if (ans) {
      const hScore = S.phorias[ans.horizontal] ?? 0;
      const vScore = S.phorias[ans.vertical]   ?? 0;
      pts = Math.round((hScore + vScore) / 2);
    }
    total += pts;
    maxTotal += 5;
    breakdown.push({ testId: 11, name: 'Prueba 11 – Phorias Cercanas', score: pts, max: 5 });
  }

  // Encandilamiento (prueba 12)
  {
    const ans = answers[12];
    let pts = 0;
    if (ans) {
      pts = S.encandilamiento.filaScores[ans.fila] ?? 0;
    }
    total += pts;
    maxTotal += 8;
    breakdown.push({ testId: 12, name: 'Prueba 12 – Encandilamiento', score: pts, max: 8 });
  }

  return { total, maxTotal, breakdown };
};

// ============================================================
// RESUMEN FINAL: detalle + PASA/NO PASA por prueba
// ============================================================
window.calcularResumenFinal = function(answers) {
  const S = window.SCORING;
  const { breakdown } = window.calcularPuntajeTotal(answers);

  const out = breakdown.map(item => {
    // Normalizamos nombre/id desde label (no perfecto, pero estable en este proyecto)
    return { ...item, status: 'N/A', detail: '' };
  });

  const find = (prefix) => out.find(x => x.name.startsWith(prefix));

  // Acuity (1,2,3,8,9,10,13) — muestra Snellen exacto: (20/20), (20/25), etc.
  [
    ['Prueba 1', 1], ['Prueba 2', 2], ['Prueba 3', 3],
    ['Prueba 8', 8], ['Prueba 9', 9], ['Prueba 10', 10],
    ['Prueba 13', 13],
  ].forEach(([p, id]) => {
    const row = out.find(x => x.name.startsWith(`${p} –`));
    if (!row) return;
    const ans = answers[id];
    const key = ans ? ((ans.noResponse || ans.col === 'NR') ? 'NR' : `${ans.col}_${ans.row}`) : 'NR';
    const snellen = (ans && ans.snellen)
      || S.snellenMap[key]
      || (typeof window.getAcuitySnellen === 'function' ? window.getAcuitySnellen(ans?.col, ans?.row) : '')
      || '';
    row.snellen = snellen;
    row.detail = snellen ? `(${snellen})` : '';
    row.isAcuity = true;
    row.status = row.score >= S.passFail.acuityMinPointsToPass ? 'PASA' : 'NO PASA';
  });

  // Phorias 4 y 11
  [['Prueba 4', 4], ['Prueba 11', 11]].forEach(([p, id]) => {
    const row = out.find(x => x.name.startsWith(`${p} –`));
    if (!row) return;
    const ans = answers[id] || {};
    if (ans.horizontal || ans.vertical) row.detail = `H:${ans.horizontal || '—'} V:${ans.vertical || '—'}`;
    const h = typeof ans.horizontal === 'string' ? parseFloat(ans.horizontal) : NaN;
    const v = typeof ans.vertical === 'string' ? parseFloat(ans.vertical) : NaN;
    const [hMin, hMax] = S.passFail.phoriasGreenRange;
    const [vMin, vMax] = S.passFail.phoriasRedRange;
    const okH = Number.isFinite(h) && h >= hMin && h <= hMax;
    const okV = Number.isFinite(v) && v >= vMin && v <= vMax;
    row.status = (okH && okV) ? 'PASA' : 'NO PASA';
  });

  // Estereopsis 5 — PASA solo si marca las 5 figuras
  {
    const row = find('Prueba 5');
    if (row) {
      const ans = answers[5] || {};
      if (ans.noResponse) {
        row.detail = '(N/R)';
      } else {
        const marked = Array.isArray(ans.seen)
          ? ans.seen.filter(Boolean).length
          : (Array.isArray(ans)
            ? ans.filter((sel, i) => sel === S.stereopsis.correctAnswers[i]).length
            : 0);
        row.detail = `(Marcadas: ${marked}/${S.stereopsis.totalFigures})`;
      }
      row.status = row.score >= S.passFail.stereopsisMinPointsToPass ? 'PASA' : 'NO PASA';
    }
  }

  // Color 6 (binario ya aplicado)
  {
    const row = find('Prueba 6');
    if (row) row.status = row.score > 0 ? 'PASA' : 'NO PASA';
  }

  // Campímetro Horizontal 7 (conteo de sí)
  {
    const row = find('Prueba 7');
    if (row) {
      const ans = answers[7];
      const yesCount = Array.isArray(ans)
        ? ans.filter(v => v === 'si').length
        : ['izquierda','derecha'].reduce((acc, side) => {
            const sideAnswers = (ans && ans[side]) ? Object.values(ans[side]) : [];
            return acc + sideAnswers.filter(v => v === 'si').length;
          }, 0);
      row.detail = `(Sí: ${yesCount}/8)`;
      row.status = yesCount >= S.passFail.campoMinYesToPass ? 'PASA' : 'NO PASA';
    }
  }

  // Campímetro Vertical 14 — PASA solo si marca las 4
  {
    const row = find('Prueba 14');
    if (row) {
      const ans = answers[14] || {};
      if (ans.none) {
        row.detail = '(Ninguna)';
      } else {
        const marked = (ans.seen || []).filter(Boolean).length;
        row.detail = `(Marcadas: ${marked}/4)`;
      }
      row.status = row.score >= S.passFail.campimetroVerticalMinToPass ? 'PASA' : 'NO PASA';
    }
  }

  // Encandilamiento 12 — puntaje por fila (Snellen); tiempo solo informativo
  {
    const row = find('Prueba 12');
    if (row) {
      const ans = answers[12] || {};
      const snellen = S.encandilamiento.snellenByFila[ans.fila] || '';
      const timeLabel = S.encandilamiento.timeLabels[ans.tiempo] || '—';
      row.snellen = snellen;
      row.timeDetail = timeLabel;
      row.isEncandilamiento = true;
      row.status = ans.fila && ans.fila <= S.passFail.encandilamientoMinFilaToPass ? 'PASA' : 'NO PASA';
    }
  }

  // Ordenar según el flujo del examen (orden de realización), no por id numérico
  const flowOrder = window.EXAM_FLOW_ORDER || [];
  const orderIndex = (testId) => {
    const idx = flowOrder.indexOf(testId);
    return idx >= 0 ? idx : Number.POSITIVE_INFINITY;
  };
  out.sort((a, b) => orderIndex(a.testId) - orderIndex(b.testId));
  return out;
};
