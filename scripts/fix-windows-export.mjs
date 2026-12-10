import { readdir, rename } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// Next.js writes Windows export data into nested directories, but the
// client requests flat filenames. See vercel/next.js#85374.
if (process.platform === 'win32') {
  const output = fileURLToPath(new URL('../out/', import.meta.url));

  for (const file of await readdir(output, { recursive: true, withFileTypes: true })) {
    if (!file.isFile() || !file.name.endsWith('.txt')) continue;

    const folders = relative(output, file.parentPath).split(sep);
    const segmentIndex = folders.findIndex((name) => name.startsWith('__next.'));
    if (segmentIndex === -1) continue;

    const filename = [...folders.slice(segmentIndex), file.name].join('.');
    const destination = join(output, ...folders.slice(0, segmentIndex), filename);
    await rename(join(file.parentPath, file.name), destination);
  }
}
