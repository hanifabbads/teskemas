export function formatRupiah(value) {
  return 'Rp' + Math.round(value).toLocaleString('id-ID');
}

export function formatPercentId(value) {
  return value.toLocaleString('id-ID', { maximumFractionDigits: 1 }) + '%';
}

export function prefersReducedMotion() {
  return Boolean(
    typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
