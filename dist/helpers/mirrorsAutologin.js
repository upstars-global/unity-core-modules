const MIRRORS_AUTOLOGIN_DB_NAME = "SERVICE_WORKER";
const MIRRORS_AUTOLOGIN_STORE_NAME = "redirectModule";
const MIRRORS_AUTOLOGIN_RECOVERY_TOKEN_KEY = "rt";
const MIRRORS_AUTOLOGIN_COOKIE_NAME = "sso_token";
const MIRRORS_AUTOLOGIN_HANDOVER_PATH = "/handover";
const MIRRORS_AUTOLOGIN_REDEEM_PATH = "/api/sso/redeem";
const MIRRORS_AUTOLOGIN_ACCEPT_HEADER = "application/vnd.s.v1+json";
function getIndexedDb() {
  return typeof indexedDB === "undefined" ? null : indexedDB;
}
function openAutologinDb(idb) {
  return new Promise((resolve, reject) => {
    const request = idb.open(MIRRORS_AUTOLOGIN_DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(MIRRORS_AUTOLOGIN_STORE_NAME)) {
        db.createObjectStore(MIRRORS_AUTOLOGIN_STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
function putRecoveryToken(db, recoveryToken) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(MIRRORS_AUTOLOGIN_STORE_NAME, "readwrite");
    tx.objectStore(MIRRORS_AUTOLOGIN_STORE_NAME).put(recoveryToken, MIRRORS_AUTOLOGIN_RECOVERY_TOKEN_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
function getRecoveryToken(db) {
  return new Promise((resolve) => {
    const tx = db.transaction(MIRRORS_AUTOLOGIN_STORE_NAME, "readonly");
    const request = tx.objectStore(MIRRORS_AUTOLOGIN_STORE_NAME).get(MIRRORS_AUTOLOGIN_RECOVERY_TOKEN_KEY);
    request.onsuccess = () => {
      resolve(typeof request.result === "string" ? request.result : "");
    };
    request.onerror = () => resolve("");
  });
}
function getCookieValue(name, cookieSource = typeof document === "undefined" ? "" : document.cookie) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = cookieSource.match(new RegExp(`(?:^|; )${escapedName}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : "";
}
async function setStoredMirrorsAutologinRecoveryToken(recoveryToken, idb = getIndexedDb()) {
  if (!idb || !recoveryToken) {
    return false;
  }
  let db = null;
  try {
    db = await openAutologinDb(idb);
    await putRecoveryToken(db, recoveryToken);
    return true;
  } catch {
    return false;
  } finally {
    db?.close();
  }
}
async function getStoredMirrorsAutologinRecoveryToken(idb = getIndexedDb()) {
  if (!idb) {
    return "";
  }
  let db = null;
  try {
    db = await openAutologinDb(idb);
    return await getRecoveryToken(db);
  } catch {
    return "";
  } finally {
    db?.close();
  }
}
async function persistMirrorsAutologinRecoveryToken() {
  const recoveryToken = getCookieValue(MIRRORS_AUTOLOGIN_COOKIE_NAME);
  return setStoredMirrorsAutologinRecoveryToken(recoveryToken);
}
function isValidMirrorsAutologinBackUrl(value) {
  if (!value || typeof value !== "string") {
    return false;
  }
  try {
    const parsedUrl = new URL(value);
    return parsedUrl.protocol === "";
  } catch {
    return value.startsWith("/") && !value.startsWith("//") && !value.includes("\\");
  }
}
export {
  MIRRORS_AUTOLOGIN_ACCEPT_HEADER,
  MIRRORS_AUTOLOGIN_COOKIE_NAME,
  MIRRORS_AUTOLOGIN_DB_NAME,
  MIRRORS_AUTOLOGIN_HANDOVER_PATH,
  MIRRORS_AUTOLOGIN_RECOVERY_TOKEN_KEY,
  MIRRORS_AUTOLOGIN_REDEEM_PATH,
  MIRRORS_AUTOLOGIN_STORE_NAME,
  getCookieValue,
  getStoredMirrorsAutologinRecoveryToken,
  isValidMirrorsAutologinBackUrl,
  persistMirrorsAutologinRecoveryToken,
  setStoredMirrorsAutologinRecoveryToken
};
//# sourceMappingURL=mirrorsAutologin.js.map
