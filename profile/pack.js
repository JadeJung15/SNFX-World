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
  function bundle(d, o, engine) {
    const core = typeof module !== 'undefined' ? require('./fox.js') : root.Fox;
    const { files, text } = core.generate(d, o);
    const kit = {
      ...files,
      'fox-snippet.md': text,
      'INSTALL.txt':
        [
          '1. Open github.com/' + d.user + '/' + d.user + '.',
          '2. Upload the fox directory at the repository root. Preserve its name.',
          '3. Paste the contents of fox-snippet.md into the root README.md.',
          '4. To update, generate again or run node fox-update.cjs from the repository root.',
          '   The optional updater uses only public GitHub data and Node 20+. Review the changed files and commit them.',
          '   If the number or names of the displayed projects change, replace the old snippet in README.md.',
          '   Never replace an existing fox/ directory without reviewing its files.',
          '',
          '한국어 · fox 폴더를 저장소 최상위에 올리고 fox-snippet.md 내용을 README.md에 붙여 넣으세요.',
          '日本語 · fox フォルダーをリポジトリ直下に置き、fox-snippet.md の内容を README.md に貼り付けてください。',
        ].join('\n') + '\n',
    };
    if (engine) {
      kit['fox-update.cjs'] =
        "/*\nMIT License\n\nCopyright (c) 2026 JadeJung15\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n*/\n" +
        engine +
        '\n' +
        "const fs=require('node:fs');\n" +
        'const config=' +
        JSON.stringify({ user: d.user, options: core.fixed(o) }) +
        ';\n' +
        'async function update(){\n' +
        '  const data=await module.exports.lookup(config.user,AbortSignal.timeout(15000));\n' +
        '  const {files,text}=module.exports.generate(data,config.options);\n' +
        "  fs.mkdirSync('fox',{recursive:true});\n" +
        '  for(const [file,svg] of Object.entries(files))fs.writeFileSync(file,svg);\n' +
        "  fs.writeFileSync('fox-snippet.md',text);\n" +
        "  console.log('Updated fox/ and fox-snippet.md. Review both before publishing.');\n" +
        '}\nupdate().catch(err=>{console.error(err.message);process.exitCode=1;});\n';
    } else
      kit['INSTALL.txt'] = kit['INSTALL.txt'].replace(
        /4\. To update,[\s\S]*?   Never/,
        '4. To update, export a fresh ZIP from the generator.\n   Never',
      );
    return kit;
  }
  const api = { crc32, zip, bundle };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.FoxPack = api;
})(globalThis);
