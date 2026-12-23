import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { DocumentStatuses } from "../../services/api/DTO/documents.js";
const useUserDocuments = defineStore("userDocuments", () => {
  const documents = ref([]);
  const getHasNotApprovedDoc = computed(() => {
    return documents.value.some((doc) => {
      return doc.status === DocumentStatuses.NotApproved;
    });
  });
  function setDocuments(docs) {
    documents.value = docs;
  }
  return {
    documents,
    getHasNotApprovedDoc,
    setDocuments
  };
});
export {
  useUserDocuments
};
//# sourceMappingURL=userDocuments.js.map
