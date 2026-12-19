// Origin-local transport. The command ledger stays in IndexedDB; only poses and revision hints travel.
(function (root) {
  'use strict';
  const S = root.Social;
  function code() {
    const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    return 'P' + Array.from(crypto.getRandomValues(new Uint8Array(7)), (n) => abc[n % 32]).join('');
  }
  let pending;
  function connect() {
    if (!pending)
      pending = new Promise((resolve, reject) => {
        const req = indexedDB.open('snfx-world:29', 1);
        req.onupgradeneeded = () => req.result.createObjectStore('ledger');
        req.onerror = () => reject(req.error);
        req.onsuccess = () => {
          const db = req.result;
          db.onversionchange = () => {
            db.close();
            pending = null;
          };
          resolve(db);
        };
      }).catch((e) => {
        pending = null;
        throw e;
      });
    return pending;
  }
  // One serialized write per intent across all local windows. Resolve only after the commit.
  async function transact(fn) {
    const db = await connect();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('ledger', fn ? 'readwrite' : 'readonly'),
        store = tx.objectStore('ledger'),
        request = store.get('world');
      let value, error;
      tx.oncomplete = () => resolve(value);
      tx.onabort = () => reject(error || tx.error || new Error('storage'));
      request.onsuccess = () => {
        try {
          const before = request.result || S.newState();
          value = fn ? fn(before) : before;
          if (fn) store.put(value, 'world');
        } catch (e) {
          error = e;
          tx.abort();
        }
      };
    });
  }
  function open(message) {
    const bc = new BroadcastChannel('snfx-world:29');
    let closed = false;
    bc.onmessage = (e) => {
      if (!closed) message(e.data);
    };
    const emit = (data) => {
      if (!closed) bc.postMessage(data);
    };
    const commit = async (fn) => {
      const s = await transact(fn);
      emit({ type: 'change', rev: s.rev });
      return s;
    };
    return {
      emit,
      read: () => transact(),
      close: () => {
        closed = true;
        bc.close();
      },
      join: (invite, seat, names, avatar) =>
        commit((s) => {
          if (invite && (!S.id(invite) || !s.people[invite] || s.seats[0] !== invite))
            throw new Error('local');
          if (!s.seats[seat]) {
            if (seat !== s.seats.length) throw new Error('local');
            const j = seat ? (s.people[invite].avatar + seat) % 4 : avatar;
            S.register(s, code(), j, names[j]);
          }
          return s;
        }),
      act: (who, cmd) => commit((s) => S.apply(s, who, cmd)),
      restore: (who, text) =>
        commit((prev) => {
          if (who !== prev.seats[0]) throw new Error('denied');
          const clean = prev.seats.length === 1 && prev.rev === 1;
          const s = S.parse(text, clean ? null : prev);
          s.rev++;
          for (const p of Object.values(s.people)) {
            p.seq++;
            p.epoch++;
          }
          return s;
        }),
    };
  }
  root.PostOffice = { open };
})(globalThis);
