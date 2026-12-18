import { ref } from "vue";
import { loadFooterPaymentsConfigReq } from "./api/requests/configs.js";
function useFooterPayments() {
  const paymentsLogo = ref([]);
  async function loadFooterPayments() {
    const data = await loadFooterPaymentsConfigReq();
    if (data) {
      paymentsLogo.value = data.payments;
    }
  }
  return {
    paymentsLogo,
    loadFooterPayments
  };
}
export {
  useFooterPayments
};
//# sourceMappingURL=footerPayments.js.map
