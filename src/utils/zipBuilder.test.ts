import test from 'node:test';
import assert from 'node:assert/strict';
import { buildZipArchive } from './zipBuilder';

test('buildZipArchive emits valid local header, central directory, and end record signatures', () => {
  const archive = buildZipArchive([
    { path: 'mini_chat/README.md', content: 'Line 1\nLine 2\nLine 3\n' },
    { path: 'mini_chat/lib/sample.dart', content: 'final text = "శుభోదయం!";' },
  ]);

  const view = new DataView(archive.buffer, archive.byteOffset, archive.byteLength);
  // Local file header signature at offset 0
  assert.equal(view.getUint32(0, true), 0x04034b50);
  // UTF-8 language encoding flag set
  assert.equal(view.getUint16(6, true), 0x0800);
  // End of central directory signature at end - 22
  const eocdOffset = archive.byteLength - 22;
  assert.equal(view.getUint32(eocdOffset, true), 0x06054b50);
  assert.equal(view.getUint16(eocdOffset + 8, true), 2);
  assert.equal(view.getUint16(eocdOffset + 10, true), 2);
});
