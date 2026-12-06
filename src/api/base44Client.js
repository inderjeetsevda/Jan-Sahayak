import { sendEmailOtp, verifyEmailOtp } from "@/lib/server-fns";

const isBrowser = typeof window !== "undefined";
const TOKEN_KEY = "jan_sahayak_token";
const USER_KEY = "jan_sahayak_user";
const USERS_DB_KEY = "jan_sahayak_registered_users";
const PENDING_REG_KEY = "jan_sahayak_pending_reg";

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

function readUsers() {
  if (!isBrowser) return {};
  try {
    return JSON.parse(window.localStorage.getItem(USERS_DB_KEY) || "{}");
  } catch {
    return {};
  }
}

function writeUsers(users) {
  if (!isBrowser) return;
  window.localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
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
    async loginViaEmailPassword(email, password) {
      const cleanEmail = (email || "").toLowerCase().trim();
      const users = readUsers();
      const existing = users[cleanEmail];

      if (!existing) {
        throw new Error("Account not found. Please create an account first.");
      }
      if (existing.password !== password) {
        throw new Error("Incorrect password. Please try again.");
      }

      const user = {
        id: existing.id,
        email: cleanEmail,
        full_name: existing.full_name,
        role: existing.role || "citizen",
      };
      if (isBrowser) {
        window.localStorage.setItem(TOKEN_KEY, "local-session-token");
        window.localStorage.setItem(USER_KEY, JSON.stringify(user));
      }
      return { access_token: "local-session-token", user };
    },
    async register({ email, password, full_name }) {
      const cleanEmail = (email || "").toLowerCase().trim();
      const users = readUsers();
      if (users[cleanEmail]) {
        const err = new Error("This email is already verified. Please sign in.");
        err.status = 400;
        throw err;
      }

      const res = await sendEmailOtp({ data: { email: cleanEmail } });
      if (isBrowser) {
        window.sessionStorage.setItem(
          PENDING_REG_KEY,
          JSON.stringify({
            email: cleanEmail,
            password,
            full_name: full_name || cleanEmail.split("@")[0],
            challengeToken: res.challengeToken,
          })
        );
      }
      return { ok: true };
    },
    async verifyOtp({ email, otpCode }) {
      if (!isBrowser) throw new Error("Browser session required");
      const raw = window.sessionStorage.getItem(PENDING_REG_KEY);
      if (!raw) {
        throw new Error("Registration session expired. Please submit the sign-up form again.");
      }
      const pending = JSON.parse(raw);
      const cleanEmail = (email || pending.email).toLowerCase().trim();

      await verifyEmailOtp({
        data: {
          email: cleanEmail,
          otpCode: String(otpCode || "").trim(),
          challengeToken: pending.challengeToken,
        },
      });

      const user = {
        id: crypto.randomUUID(),
        email: cleanEmail,
        full_name: pending.full_name,
        role: "citizen",
      };
      const users = readUsers();
      users[cleanEmail] = { ...user, password: pending.password };
      writeUsers(users);

      window.sessionStorage.removeItem(PENDING_REG_KEY);
      window.localStorage.setItem(TOKEN_KEY, "local-session-token");
      window.localStorage.setItem(USER_KEY, JSON.stringify(user));

      return { access_token: "local-session-token", user };
    },
    async resendOtp(email) {
      if (!isBrowser) throw new Error("Browser session required");
      const raw = window.sessionStorage.getItem(PENDING_REG_KEY);
      const pending = raw ? JSON.parse(raw) : {};
      const cleanEmail = (email || pending.email || "").toLowerCase().trim();

      const res = await sendEmailOtp({ data: { email: cleanEmail } });
      window.sessionStorage.setItem(
        PENDING_REG_KEY,
        JSON.stringify({ ...pending, email: cleanEmail, challengeToken: res.challengeToken })
      );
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
