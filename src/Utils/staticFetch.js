let _dbPromise = null;

function getDb() {
  if (!_dbPromise) {
    _dbPromise = fetch(`${import.meta.env.BASE_URL}db.json`).then((r) => r.json());
  }
  return _dbPromise;
}

export async function fetchStatic(endpoint) {
  const key = String(endpoint || "").replace(/^\/+|\/+$/g, "");
  const db = await getDb();
  const payload = db[key];
  return {
    ok: payload !== undefined,
    status: payload !== undefined ? 200 : 404,
    json: async () => payload,
  };
}
