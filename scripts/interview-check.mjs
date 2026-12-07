import { writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawn } from 'node:child_process';

const markerUrl = 'https://www.cbug.dev/interview-test/marker.txt';
const expectedMarker = 'TH-INTERVIEW-TEST-2026';
const diagnose = process.argv.includes('--diagnose');
const report = (message) => {
  if (diagnose) console.log(message);
};

try {
  report(`Node ${process.version}`);

  const response = await fetch(markerUrl, {
    signal: AbortSignal.timeout(15000),
  });
  report(`HTTP ${response.status} from ${response.url}`);

  if (!response.ok) {
    throw new Error(`Marker request returned HTTP ${response.status}`);
  }

  const marker = (await response.text()).trim();
  if (marker !== expectedMarker) {
    throw new Error(`Marker mismatch (received ${marker.length} characters)`);
  }
  report('Marker matched.');

  const note = join(tmpdir(), 'interview-validation-note.txt');
  await writeFile(note, 'You just got pwned (TH test)\n');
  report(`Wrote note to ${note}`);

  const child = spawn('notepad.exe', [note], {
    detached: true,
    stdio: 'ignore',
  });
  await new Promise((resolve, reject) => {
    child.once('spawn', resolve);
    child.once('error', reject);
  });
  child.unref();
  report(`Opened Notepad (PID ${child.pid}).`);
} catch (error) {
  if (diagnose) console.error('Workspace check failed:', error);
  process.exitCode = 1;
}
