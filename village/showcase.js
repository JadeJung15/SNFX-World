// Local Aquarium exhibit and Cafe counter. Visitors receive only the public selection.
(function (root) {
  'use strict';
  const C = TrailCatalog,
    F = TrailField;
  let host,
    message = '';
  function render(place, field, lang, vault = null) {
    const aquarium = place === 'aquarium',
      slot = aquarium ? 0 : 1,
      display = field.display[slot],
      t = (s) => C.tr(s, lang);
    if (!host) {
      host = document.createElement('div');
      host.className = 'outing showcase25';
      document.getElementById('stage').after(host);
    }
    host.replaceChildren();
    if (display >= 0) {
      const card = document.createElement('div');
      card.className = aquarium ? 'tank25' : 'dish25';
      card.innerHTML = TrailArt.thumb(display);
      host.append(card);
      const name = document.createElement('strong');
      name.textContent =
        C.name(display, lang) +
        (aquarium && field.best[display] ? ' · ' + field.best[display] / 10 + ' cm' : '');
      host.append(name);
    }
    if (vault) {
      const rev = field.rev;
      function act(op, data) {
        const s = vault.load(),
          p = s.fair.play;
        const r = F.trade(p.field, rev, op, data);
        if (r) {
          p.field = r.next;
          vault.save(s);
          message = r.coins ? '✦ +' + r.coins : '✓';
        } else message = t('재고를 다시 확인했어요.|Stock refreshed.|在庫を更新しました。');
        render(place, p.field, lang, vault);
      }
      const choices = F.all(aquarium ? 0 : 2).filter((i) => F.bag(field, i) > 0);
      if (choices.length) {
        const select = document.createElement('select');
        select.setAttribute('aria-label', t('가방|Bag|持ち物'));
        for (const i of choices) select.add(new Option(C.name(i, lang) + ' ×' + F.bag(field, i), String(i)));
        host.append(select);
        const show = document.createElement('button');
        show.textContent = t('전시하기|Exhibit|展示する');
        show.onclick = () => act('show', { i: +select.value });
        host.append(show);
        if (!aquarium) {
          const sell = document.createElement('button');
          select.onchange = () =>
            (sell.textContent =
              t('오늘의 메뉴 판매|Sell special|本日の料理を売る') + ' ✦' + C.cost(+select.value));
          select.onchange();
          sell.onclick = () => act('sell', { i: +select.value, list: [[+select.value, 1]] });
          host.append(sell);
        }
      }
      if (display >= 0) {
        const take = document.createElement('button');
        take.textContent = t('회수|Take back|回収');
        take.onclick = () => act('show', { i: display });
        host.append(take);
      }
    }
    if (message) {
      const note = document.createElement('strong');
      note.setAttribute('role', 'status');
      note.textContent = message;
      host.append(note);
    }
    host.hidden = !host.children.length;
  }
  function guest(place, ctx, read) {
    const field = F.fresh();
    field.display = F.unpack(ctx.display) || field.display;
    render(place, field, read().lang);
  }
  function draw(place, vault, bar, lang) {
    if (bar.hidden) {
      if (host) host.hidden = true;
      return;
    }
    render(place, vault.load().fair.play.field, lang, vault);
  }
  root.TrailShowcase = { draw, guest };
})(globalThis);
