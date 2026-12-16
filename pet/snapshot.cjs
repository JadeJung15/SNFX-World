// Create one portable, offline-ready edition with public data for one account.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const Pet = require('./pet.js');
const read = (file) => fs.readFileSync(path.join(__dirname, file), 'utf8');
function build(data, savedAt, profile) {
  const login = Pet.login(data.user);
  Pet.progress(data.total);
  if (data.total > 0 && !Number.isFinite(data.last)) throw Error('Missing last commit');
  const snapshot = JSON.stringify({
    user: login,
    total: data.total,
    last: data.last,
    savedAt,
    profile: profile ? Pet.publicProfile(data, profile) : undefined,
  }).replaceAll('<', '\\u003c');
  let html = read('index.html')
    .replace(/<a class="brand" id="worldLink"[^>]*>([\s\S]*?)<\/a>/, '<div class="brand">$1</div>')
    .replace(/<a id="worldFoot"[^>]*>[^<]*<\/a>/, '<b>SNFX-Pet</b>');
  const font = fs.readFileSync(path.join(__dirname, 'Galmuri11-Bold.woff2')).toString('base64');
  html = html
    .replaceAll(
      '"icon.svg"',
      '"data:image/svg+xml;base64,' + Buffer.from(read('icon.svg')).toString('base64') + '"',
    )
    .replace(
      '<link rel="stylesheet" href="style.css">',
      () =>
        '<style>' +
        read('style.css').replace('url(Galmuri11-Bold.woff2)', 'url(data:font/woff2;base64,' + font + ')') +
        '</style>',
    )
    .replace(/<script defer src="(pet|zip|app|\.\.\/village\/growth)\.js(?:\?v=2[12345678])?"><\/script>/g, '');
  const source = ['window.savedPet = ' + snapshot + ';', read('pet.js'), read('zip.js'), read('app.js')].join(
    '\n',
  );
  const licenses = read('LICENSE') + '\n' + read('OFL.txt');
  return html.replace(
    '</body>',
    () =>
      '<script>\n' +
      source.replace(/<\/script/gi, '<\\/script') +
      '\n</script>\n<!--\n' +
      licenses +
      '\n-->\n</body>',
  );
}
async function main() {
  if (!process.argv[2]) throw Error('Usage: node snapshot.cjs USER [new-file.html]');
  const user = Pet.login(process.argv[2]);
  const target = path.resolve(process.argv[3] || 'SNFX-Pet-' + user + '.html');
  if (!/\.html$/i.test(target)) throw Error('Choose a new .html file');
  const data = await Pet.lookup(user, AbortSignal.timeout(15000));
  const profile = await Pet.lookupProfile(user, AbortSignal.timeout(15000)).catch(() => undefined);
  const savedAt = Date.now();
  fs.writeFileSync(target, build(data, savedAt, profile), { flag: 'wx' });
  console.log(user, data.total, 'commits', new Date(savedAt).toISOString(), target);
}
module.exports = build;
if (require.main === module)
  main().catch((e) => {
    console.error(e.message);
    process.exitCode = 1;
  });
