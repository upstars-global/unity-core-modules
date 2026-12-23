import { http } from "./http.js";
const i18nMessages = {
  async loadMessages(locale) {
    const timeStamp = Math.round(Date.now() / (1e3 * 300));
    try {
      const { data } = await http().get(`/messages/${locale}.json?t=${timeStamp}`);
      return data;
    } catch (e) {
      console.error(e);
    }
  }
};
export {
  i18nMessages as default
};
//# sourceMappingURL=i18nMessages.js.map
