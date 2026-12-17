export function empuje(foto, cursor, { radio = 220, fuerza = 90 } = {}) {
  if (!cursor) return { dx: 0, dy: 0 };
  const vx = foto.x - cursor.x;
  const vy = foto.y - cursor.y;
  const distancia = Math.hypot(vx, vy);
  if (distancia >= radio) return { dx: 0, dy: 0 };
  const magnitud = fuerza * (1 - distancia / radio) ** 2;

  if (distancia === 0) return { dx: 0, dy: -magnitud };
  return { dx: (vx / distancia) * magnitud, dy: (vy / distancia) * magnitud };
}
