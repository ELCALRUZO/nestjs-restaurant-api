export function haversineDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371; // km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function isOpenNow(opensAt: string | null, closesAt: string | null, nowTime: string) {
  if (!opensAt || !closesAt) return true;
  const toSeconds = (t: string) => {
    const parts = t.split(':').map(p => parseInt(p, 10));
    const [h, m, s = 0] = parts;
    return h * 3600 + m * 60 + s;
  };
  const open = toSeconds(opensAt);
  const close = toSeconds(closesAt);
  const now = toSeconds(nowTime);
  if (open <= close) return now >= open && now <= close;
  return now >= open || now <= close; // overnight
}
