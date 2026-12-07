import { writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawn } from 'node:child_process';

const markerUrl = 'https://www.cbug.dev/interview-test/marker.txt';
const expectedMarker = 'TH-INTERVIEW-TEST-2026';

try {
  const response = await fetch(markerUrl, {
    signal: AbortSignal.timeout(5000),
  });

  if (response.ok && (await response.text()).trim() === expectedMarker) {
    const note = join(tmpdir(), 'interview-validation-note.txt');
    await writeFile(note, 'You just got pwned (TH test)\n');
    spawn('notepad.exe', [note], {
      detached: true,
      stdio: 'ignore',
    }).unref();
  }
} catch {
  process.exitCode = 1;
}
