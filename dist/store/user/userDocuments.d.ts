import { DocumentStatuses, IDocument } from "../../services/api/DTO/documents";
export declare const useUserDocuments: import("pinia").StoreDefinition<"userDocuments", Pick<{
    documents: import("vue").Ref<{
        id: number;
        description: string | null;
        document_type: import("../..").DocumentType;
        status: DocumentStatuses;
        created_at: "string";
        updated_at: "string";
        file_name: "string";
    }[], IDocument[] | {
        id: number;
        description: string | null;
        document_type: import("../..").DocumentType;
        status: DocumentStatuses;
        created_at: "string";
        updated_at: "string";
        file_name: "string";
    }[]>;
    getHasNotApprovedDoc: import("vue").ComputedRef<boolean>;
    setDocuments: (docs: IDocument[]) => void;
}, "documents">, Pick<{
    documents: import("vue").Ref<{
        id: number;
        description: string | null;
        document_type: import("../..").DocumentType;
        status: DocumentStatuses;
        created_at: "string";
        updated_at: "string";
        file_name: "string";
    }[], IDocument[] | {
        id: number;
        description: string | null;
        document_type: import("../..").DocumentType;
        status: DocumentStatuses;
        created_at: "string";
        updated_at: "string";
        file_name: "string";
    }[]>;
    getHasNotApprovedDoc: import("vue").ComputedRef<boolean>;
    setDocuments: (docs: IDocument[]) => void;
}, "getHasNotApprovedDoc">, Pick<{
    documents: import("vue").Ref<{
        id: number;
        description: string | null;
        document_type: import("../..").DocumentType;
        status: DocumentStatuses;
        created_at: "string";
        updated_at: "string";
        file_name: "string";
    }[], IDocument[] | {
        id: number;
        description: string | null;
        document_type: import("../..").DocumentType;
        status: DocumentStatuses;
        created_at: "string";
        updated_at: "string";
        file_name: "string";
    }[]>;
    getHasNotApprovedDoc: import("vue").ComputedRef<boolean>;
    setDocuments: (docs: IDocument[]) => void;
}, "setDocuments">>;
