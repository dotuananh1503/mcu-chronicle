export function parseRows(text) {
  return text.trim()
    .split(/\r?\n/)
    .filter(line => line.trim() && !line.startsWith('#'))
    .map(line => line.split('|').map(value => value.trim()));
}
