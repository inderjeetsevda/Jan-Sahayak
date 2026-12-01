const isBrowser = typeof window !== "undefined";
const TOKEN_KEY = "jan_sahayak_token";
const USER_KEY = "jan_sahayak_user";

function readList(entity) {
  if (!isBrowser) return [];
  try {
    return JSON.parse(window.localStorage.getItem(`jan_sahayak_${entity}`) || "[]");
  } catch {
    return [];
  }
}

function writeList(entity, items) {
  if (!isBrowser) return;
  window.localStorage.setItem(`jan_sahayak_${entity}`, JSON.stringify(items));
}

function createEntityStore(entity) {
  return {
    async list(sort = "-created_date", limit = 100) {
      const items = readList(entity);
      const sorted = [...items].sort((a, b) =>
        sort.startsWith("-")
          ? String(b.created_date || "").localeCompare(String(a.created_date || ""))
          : String(a.created_date || "").localeCompare(String(b.created_date || ""))
      );
      return sorted.slice(0, limit);
    },
    async filter(query = {}, sort = "-created_date", limit = 100) {
      const items = await this.list(sort, 500);
      return items
        .filter((item) =>
          Object.entries(query).every(([k, v]) => v === undefined || item[k] === v)
        )
        .slice(0, limit);
    },
    async get(id) {
      return readList(entity).find((item) => item.id === id) || null;
    },
    async create(data) {
      const items = readList(entity);
      const record = {
        id: crypto.randomUUID(),
        created_date: new Date().toISOString(),
        updated_date: new Date().toISOString(),
        ...data,
      };
      items.unshift(record);
      writeList(entity, items);
      return record;
    },
    async update(id, data) {
      const items = readList(entity);
      const idx = items.findIndex((item) => item.id === id);
      if (idx === -1) return null;
      items[idx] = { ...items[idx], ...data, updated_date: new Date().toISOString() };
      writeList(entity, items);
      return items[idx];
    },
    async delete(id) {
      const items = readList(entity).filter((item) => item.id !== id);
      writeList(entity, items);
      return { success: true };
    },
  };
}

const entitiesProxy = new Proxy(
  {},
  {
    get(_, entityName) {
      return createEntityStore(String(entityName));
    },
  }
);

export const base44 = {
  entities: entitiesProxy,
  auth: {
    hasToken() {
      return isBrowser && Boolean(window.localStorage.getItem(TOKEN_KEY));
    },
    setToken(token) {
      if (isBrowser) window.localStorage.setItem(TOKEN_KEY, token);
    },
    async me() {
      if (!isBrowser) return null;
      const raw = window.localStorage.getItem(USER_KEY);
      if (!raw) throw new Error("Not authenticated");
      return JSON.parse(raw);
    },
    async loginViaEmailPassword(email) {
      const user = {
        id: "local-citizen",
        email: email || "citizen@jansahayak.in",
        full_name: (email || "Citizen").split("@")[0],
        role: "admin",
      };
      if (isBrowser) {
        window.localStorage.setItem(TOKEN_KEY, "local-session-token");
        window.localStorage.setItem(USER_KEY, JSON.stringify(user));
      }
      return { access_token: "local-session-token", user };
    },
    async register({ email, full_name }) {
      const user = {
        id: "local-citizen",
        email,
        full_name: full_name || email.split("@")[0],
        role: "admin",
      };
      if (isBrowser) {
        window.localStorage.setItem(TOKEN_KEY, "local-session-token");
        window.localStorage.setItem(USER_KEY, JSON.stringify(user));
      }
      return { access_token: "local-session-token", user };
    },
    async verifyOtp() {
      return { access_token: "local-session-token" };
    },
    async resendOtp() {
      return { success: true };
    },
    async resetPasswordRequest() {
      return { success: true };
    },
    async resetPassword() {
      return { success: true };
    },
    logout(redirectUrl) {
      if (isBrowser) {
        window.localStorage.removeItem(TOKEN_KEY);
        window.localStorage.removeItem(USER_KEY);
        if (redirectUrl) window.location.href = redirectUrl;
      }
    },
    redirectToLogin(nextUrl) {
      if (isBrowser) {
        const target = nextUrl ? `?next=${encodeURIComponent(nextUrl)}` : "";
        window.location.href = `/login${target}`;
      }
    },
  },
};
