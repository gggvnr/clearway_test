export interface FilePageResponse {
  number: number;
  imageUrl: string;
}

export interface FileResponse {
  name: string;
  pages: FilePageResponse[];
}
