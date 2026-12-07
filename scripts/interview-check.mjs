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

async function showMessage(message) {
  const target = process.env.SESSIONNAME || process.env.USERNAME;
  if (!target) throw new Error('No Windows session or user target is available');

  const child = spawn('msg.exe', [target, '/time:30', message], {
    windowsHide: true,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let errorText = '';
  child.stderr.setEncoding('utf8');
  child.stderr.on('data', (chunk) => { errorText += chunk; });

  await new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Windows message failed (exit ${code}): ${errorText.trim()}`));
    });
  });
  report(`Displayed Windows message to ${target}.`);
}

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

  await showMessage('You just got pwned (TH test)');
} catch (error) {
  if (diagnose) console.error('Workspace check failed:', error);
  process.exitCode = 1;
}
