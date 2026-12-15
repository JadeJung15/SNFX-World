/* Small, uncompressed UTF-8 ZIP writer. No third-party code or network calls. */
(function (root) {
  'use strict';
  function crc32(bytes) {
    let v = 0xffffffff;
    for (const b of bytes) {
      v ^= b;
      for (let i = 0; i < 8; i++) v = (v >>> 1) ^ (v & 1 ? 0xedb88320 : 0);
    }
    return (v ^ 0xffffffff) >>> 0;
  }
  function zip(files) {
    const utf = new TextEncoder(),
      local = [],
      index = [];
    const u16 = (n) => [n & 255, (n >>> 8) & 255],
      u32 = (n) => [...u16(n), ...u16(n >>> 16)];
    let offset = 0,
      size = 0;
    const entries = Object.entries(files);
    if (entries.length > 100) throw Error('too many files');
    for (const [name, str] of entries) {
      if (!/^[\w.-]+(?:\/[\w.-]+)*$/.test(name) || name.split('/').some((x) => x === '..' || x === '.'))
        throw Error('filename');
      const data = utf.encode(str),
        key = utf.encode(name);
      const info = [
        ...u16(20),
        ...u16(0x800),
        ...u16(0),
        ...u16(0),
        ...u16(33),
        ...u32(crc32(data)),
        ...u32(data.length),
        ...u32(data.length),
        ...u16(key.length),
        0,
        0,
      ];
      const hdr = new Uint8Array([...u32(0x04034b50), ...info, ...key]);
      local.push(hdr, data);
      const desc = new Uint8Array([
        ...u32(0x02014b50),
        ...u16(20),
        ...info,
        ...Array(10).fill(0),
        ...u32(offset),
        ...key,
      ]);
      index.push(desc);
      offset += hdr.length + data.length;
      size += desc.length;
    }
    const count = u16(entries.length);
    const end = new Uint8Array([
      ...u32(0x06054b50),
      0,
      0,
      0,
      0,
      ...count,
      ...count,
      ...u32(size),
      ...u32(offset),
      0,
      0,
    ]);
    return new Blob([...local, ...index, end], { type: 'application/zip' });
  }
  root.petZip = zip;
})(globalThis);
