export function esc(value) {
  return String(value === undefined || value === null ? '' : value).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
  });
}

export function pad(value) {
  return String(value).padStart(2, '0');
}

export function fmtDuration(ms) {
  const total = Math.max(0, Math.floor((Number(ms) || 0) / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return pad(minutes) + ':' + pad(seconds);
}

export function spinnerHtml(label) {
  return '<div class="loading"><span class="spinner"></span>' + esc(label || '加载中') + '</div>';
}
