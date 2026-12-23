const CookieController = {
  get: (name) => {
    if (typeof document === "undefined") {
      return;
    }
    const pattern = new RegExp(`(?:^|; )${name.replace(/([.$?*|{}()[\]\\/+^])/g, "\\$1")}=([^;]*)`);
    const matches = document.cookie.match(pattern);
    return matches ? decodeURIComponent(matches[1]) : void 0;
  },
  set: (name, val, opts) => {
    if (typeof document === "undefined") {
      return;
    }
    const options = opts || {};
    let expires = options.expires;
    if (expires) {
      if (typeof expires == "number") {
        const date = /* @__PURE__ */ new Date();
        date.setTime(date.getTime() + expires * 1e3);
        expires = options.expires = date;
      }
      if (expires instanceof Date) {
        options.expires = expires.toUTCString();
      }
    }
    const value = encodeURIComponent(val);
    let updatedCookie = `${name}=${value}`;
    for (const propName in options) {
      if (propName) {
        updatedCookie = `${updatedCookie}; ${propName}`;
        const propValue = options[propName];
        if (propValue !== true) {
          updatedCookie = `${updatedCookie}=${propValue}`;
        }
      }
    }
    document.cookie = updatedCookie;
  }
};
export {
  CookieController
};
//# sourceMappingURL=CookieController.js.map
