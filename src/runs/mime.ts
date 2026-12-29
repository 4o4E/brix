import { fileMime } from '../../skills/brix-browser/scripts/mime.mjs';

export function mimeOf(filename: string): string {
  const type = fileMime(filename);
  return type === 'text/plain' || type === 'text/html' || type === 'text/csv'
    ? `${type}; charset=utf-8` : type;
}

const NAME_RE = /^[A-Za-z0-9._-]{1,255}$/;
// runId 形如 "2026-05-25-8KqL2nQrM5x"：local 日期 + 11 字符 base62。
// 严格匹配防 path traversal —— `..` 这种通用 deny-list 也保留为兜底。
const RUN_ID_RE = /^\d{4}-\d{2}-\d{2}-[0-9A-Za-z]{11}$/;
const SCRIPT_NAME_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;

export function isValidName(name: string): boolean {
  return NAME_RE.test(name) && !name.startsWith('.') && !name.includes('..');
}

export function isValidRunId(id: string): boolean {
  return RUN_ID_RE.test(id) && !id.startsWith('.') && !id.includes('..');
}

export function isValidScriptName(name: string): boolean {
  return SCRIPT_NAME_RE.test(name);
}

/** 把任意候选名规范成安全文件名；非法字符替换成 _，仍非法则返回 fallback */
export function sanitizeName(candidate: string, fallback: string): string {
  const cleaned = candidate
    .replace(/[\\/]/g, '_')
    .replace(/\.\./g, '_')
    .replace(/[^A-Za-z0-9._-]/g, '_')
    .replace(/^\.+/, '_')
    .slice(0, 255);
  return isValidName(cleaned) ? cleaned : fallback;
}
