import path from "path";
import type { NextConfig } from "next";

// vungtaugf.vn đã chuyển sang vungtauev.vn (03/11/2026). Mọi đường dẫn chuyển hướng vĩnh viễn (308)
// tới trang tương ứng nhất trên vungtauev.vn để giữ khách và thứ hạng tìm kiếm.
// Riêng các file xác minh Google Search Console vẫn phục vụ tại chỗ, để dùng công cụ "Thay đổi địa chỉ".
const NEW_SITE = "https://vungtauev.vn";
const KEEP = "google(fcc9075eaf5cae66|344073c3f5da2d64)\\.html";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos", pathname: "/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
  async redirects() {
    const to = (source: string, dest: string) => ({ source, destination: `${NEW_SITE}${dest}`, permanent: true });
    return [
      to("/", "/"),
      to("/san-pham", "/vinfast-vung-tau"),
      to("/san-pham/:id", "/vinfast-vung-tau"),
      to("/dang-ky-xanhsm", "/dang-ky-green-sm"),
      to("/tin-tuc", "/tin-tuc"),
      to("/tin-tuc/:slug*", "/tin-tuc"),
      to("/lien-he", "/lien-he"),
      // Giới thiệu, chính sách, điều khoản, sitemap và mọi đường dẫn khác: về trang chủ
      to(`/:path((?!${KEEP}$).*)`, "/"),
    ];
  },
};

export default nextConfig;
