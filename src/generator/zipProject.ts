import JSZip from 'jszip'

/**
 * 将 files 打成 zip Blob（浏览器内完成，无后端）。
 * @param rootDir zip 内根目录名，例如 my-app-react-ts-antd
 */
export async function zipProjectFiles(
  files: Record<string, string>,
  rootDir: string
): Promise<Blob> {
  const zip = new JSZip()
  const root = rootDir.replace(/[/\\]+$/, '')
  for (const [relPath, content] of Object.entries(files)) {
    const normalized = relPath.replace(/^[/\\]+/, '').replace(/\\/g, '/')
    zip.file(`${root}/${normalized}`, content)
  }
  return zip.generateAsync({ type: 'blob' })
}
