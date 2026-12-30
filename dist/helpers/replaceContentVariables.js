import { useI18n } from "vue-i18n";
import { useUserBalance } from "../store/user/userBalance.js";
function useContentParser() {
  const { rt } = useI18n();
  const { userCurrency } = useUserBalance();
  function replaceContentVariables(content, variables) {
    const resolvedVariables = Object.entries(variables).reduce((acc, [key, value]) => {
      acc[key] = value[userCurrency] || value.EUR;
      return acc;
    }, {});
    return rt(content, resolvedVariables);
  }
  function formatText(text, variables) {
    if (!text) {
      return "";
    }
    return variables ? replaceContentVariables(text, variables) : text;
  }
  return {
    replaceContentVariables,
    formatText
  };
}
export {
  useContentParser
};
//# sourceMappingURL=replaceContentVariables.js.map
