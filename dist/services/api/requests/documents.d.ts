import { IDocument } from "../DTO/documents";
export declare function loadDocuments(): Promise<IDocument[] | Error>;
export declare function uploadDocuments(file: File, description: string): Promise<IDocument[] | void>;
export declare function deleteDocument(id: string): Promise<void>;
