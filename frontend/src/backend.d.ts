import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface StreamingLink {
    url: string;
    quality: string;
    siteName: string;
}
export interface Movie {
    title: string;
    source: string;
    cast: string;
    quality: string;
    year: bigint;
    streamingLinks: Array<StreamingLink>;
    trailerUrl: string;
    synopsis: string;
    posterUrl: string;
}
export interface StreamingSite {
    baseUrl: string;
    quality: string;
    name: string;
    logoUrl: string;
}
export interface Review {
    text: string;
    timestamp: bigint;
    rating: bigint;
}
export interface backendInterface {
    layDanhGia(maPhim: string): Promise<Array<Review>>;
    layPhimTheoTen(tenPhim: string): Promise<Movie | null>;
    layTatCaDanhGia(): Promise<Array<[string, Array<Review>]>>;
    layTatCaPhim(): Promise<Array<Movie>>;
    layTrangPhim(): Promise<Array<StreamingSite>>;
    layTrangPhimTheoTen(ten: string): Promise<StreamingSite | null>;
    nhapDuLieuHangLoat(phim: Array<Movie>): Promise<void>;
    themDanhGia(maPhim: string, danhGia: bigint, noiDung: string): Promise<void>;
    themPhim(tenPhim: string, namPhatHanh: bigint, moTa: string, dienVien: string, posterUrl: string, trailerUrl: string, chatLuong: string, streamingLinks: Array<StreamingLink>, nguon: string): Promise<void>;
    themTrangPhim(ten: string, logoUrl: string, baseUrl: string, chatLuong: string): Promise<void>;
}