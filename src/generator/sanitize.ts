/** 文件名 / zip 名安全化 */
export function sanitizeForPathSegment(name: string): string {
  const s = name
    .trim()
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
  return s.length > 0 ? s.slice(0, 80) : 'project'
}

export function zipBaseName(projectName: string, stack: string): string {
  return `${sanitizeForPathSegment(projectName)}-${stack}`
}
