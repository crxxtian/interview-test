import { writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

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
  if (!response.ok) throw new Error(`Marker request returned HTTP ${response.status}`);

  const downloadedText = await response.text();
  const markerFile = join(tmpdir(), 'interview-test-marker.txt');
  await writeFile(markerFile, downloadedText);
  report(`Downloaded marker to ${markerFile}`);

  if (downloadedText.trim() !== expectedMarker) {
    throw new Error(`Marker mismatch (received ${downloadedText.length} characters)`);
  }
  report('Marker matched.');

  const note = join(tmpdir(), 'interview-validation-note.txt');
  await writeFile(note, 'You just got pwned (TH test)\n');
  report(`Wrote note to ${note}`);
} catch (error) {
  if (diagnose) console.error('Workspace check failed:', error);
  process.exitCode = 1;
}
