import type { Metadata } from "next";
import { getNewsArticleKeywords, getNewsById, NEWS_SEO } from "@/lib/content/news";
import { getProductById, PRODUCTS_SEO } from "@/lib/content/products";
import {
  createAlternates,
  DEFAULT_DESCRIPTION,
  getAbsoluteUrl,
  HOME_TITLE,
  resolveMetadataImageUrl,
  SEO_KEYWORDS,
  SITE_NAME,
  baseMetadata,
  homePageMetadata,
} from "@/lib/seo";

type StaticPageConfig = {
  title: string;
  description: string;
  keywords?: string[];
};

/** Metadata tĩnh cho các trang cố định (1.1) */
export const STATIC_PAGE_METADATA: Record<string, StaticPageConfig> = {
  "/gioi-thieu": {
    title: "Giới thiệu HTX Vận Tải Vũng Tàu GF",
    description:
      "Câu chuyện HTX Vận Tải Vũng Tàu GF — hành trình xanh cùng bác tài: xe VinFast, phù hiệu HTX, app Xanh SM. Vững tay lái, trọn niềm tin, xanh tương lai.",
    keywords: [
      "giới thiệu vũng tàu gf",
      "hợp tác xã vận tải vũng tàu",
      "htx vận tải vũng tàu gf",
      "xe vinfast vũng tàu",
      "xanhsm vũng tàu",
    ],
  },
  "/san-pham": {
    title: "Ô tô VinFast Vũng Tàu",
    description:
      "Danh mục xe điện VinFast tại Vũng Tàu GF: Herio Green, VF5, Limo Green, EC Van. Tư vấn giá, khuyến mãi và trả góp — hotline 0965 066 777.",
    keywords: ["ô tô vinfast vũng tàu", "xe điện vinfast", "mua xe vinfast vũng tàu"],
  },
  "/dang-ky-xanhsm": {
    title: "Đăng ký XanhSM Vũng Tàu",
    description:
      "Đăng ký lái XanhSM Vũng Tàu qua Hợp tác xã Vũng Tàu GF. Hỗ trợ thủ tục, tư vấn xe điện VinFast và chính sách dành cho tài xế.",
    keywords: ["đăng ký xanhsm vũng tàu", "xanhsm vũng tàu", "lái xanhsm"],
  },
  "/tin-tuc": {
    title: "Tin tức",
    description:
      "Cập nhật tin tức VinFast, hoạt động Vũng Tàu GF, kiến thức xe điện và XanhSM tại Bà Rịa - Vũng Tàu.",
    keywords: [
      "tin tức vinfast",
      "tin tức vũng tàu gf",
      "cập nhật xe điện",
    ],
  },
  "/lien-he": {
    title: "Liên hệ",
    description:
      "Liên hệ Vũng Tàu GF — 1218 đường Phạm Hùng, Phường Bà Rịa, TP HCM. Hotline 0965 066 777, email htxvungtaugf@gmail.com. Tư vấn mua xe VinFast và XanhSM.",
    keywords: ["liên hệ vũng tàu gf", "showroom vinfast vũng tàu"],
  },
  "/chinh-sach-bao-mat": {
    title: "Chính sách bảo mật",
    description:
      "Chính sách bảo mật thông tin khách hàng của website Hợp tác xã vận tải Vũng Tàu GF.",
  },
  "/dieu-khoan-su-dung": {
    title: "Điều khoản sử dụng",
    description:
      "Điều khoản sử dụng website và dịch vụ của Hợp tác xã vận tải Vũng Tàu GF.",
  },
};

function buildOpenGraphImage(url: string, alt: string) {
  return [
    {
      url: resolveMetadataImageUrl(url),
      width: 1200,
      height: 630,
      alt,
    },
  ];
}

function buildPageMetadata(options: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
}): Metadata {
  const ogImages = options.image
    ? buildOpenGraphImage(
        options.image,
        options.imageAlt ?? options.title,
      )
    : baseMetadata.openGraph?.images;

  return {
    title: options.title,
    description: options.description,
    keywords: options.keywords ?? [...SEO_KEYWORDS],
    alternates: createAlternates(options.path),
    openGraph: {
      type: options.type ?? "website",
      locale: "vi_VN",
      url: getAbsoluteUrl(options.path),
      siteName: SITE_NAME,
      title: options.title,
      description: options.description,
      images: ogImages,
      ...(options.type === "article" && options.publishedTime
        ? { publishedTime: options.publishedTime }
        : {}),
      ...(options.authors?.length ? { authors: options.authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: options.title,
      description: options.description,
      images: options.image
        ? [resolveMetadataImageUrl(options.image)]
        : baseMetadata.twitter?.images,
    },
  };
}

function parseNewsDate(date: string): string | undefined {
  const [day, month, year] = date.split("/").map(Number);
  if (!day || !month || !year) return undefined;
  return new Date(year, month - 1, day).toISOString();
}

/** Metadata động theo slug URL (1.2) */
export function resolveMetadataFromSlug(slug?: string[]): Metadata {
  const segments = slug ?? [];
  const path =
    segments.length === 0 ? "/" : `/${segments.join("/")}`;

  if (segments.length === 0) {
    return homePageMetadata;
  }

  if (segments.length === 1) {
    const staticMeta = STATIC_PAGE_METADATA[path];
    if (staticMeta) {
      return buildPageMetadata({
        title: staticMeta.title,
        description: staticMeta.description,
        path,
        keywords: staticMeta.keywords,
      });
    }
  }

  if (segments.length === 2 && segments[0] === "san-pham") {
    const product = getProductById(segments[1]);
    if (product) {
      const title = `${product.name} — ${product.price}`;
      return buildPageMetadata({
        title,
        description: product.description,
        path,
        keywords: [
          product.name.toLowerCase(),
          "vinfast vũng tàu",
          "mua xe vinfast",
        ],
        image: product.image,
        imageAlt: `${product.name} — ${SITE_NAME}`,
      });
    }
  }

  if (segments.length === 2 && segments[0] === "tin-tuc") {
    const article = getNewsById(segments[1]);
    if (article) {
      return buildPageMetadata({
        title: article.metaTitle,
        description: article.excerpt,
        path,
        keywords: getNewsArticleKeywords(article),
        image: article.image,
        imageAlt: article.imageAlt,
        type: "article",
        publishedTime: parseNewsDate(article.date),
        authors: [article.author.name],
      });
    }
  }

  return {
    title: "Không tìm thấy trang",
    description: DEFAULT_DESCRIPTION,
    robots: { index: false, follow: false },
  };
}

/** Pre-render các URL tĩnh và động cho SEO */
export function getMetadataStaticParams(): { slug?: string[] }[] {
  const staticSlugs = Object.keys(STATIC_PAGE_METADATA).map((path) => ({
    slug: path.slice(1).split("/"),
  }));

  const productSlugs = PRODUCTS_SEO.map((p) => ({
    slug: ["san-pham", p.id],
  }));

  const newsSlugs = NEWS_SEO.map((n) => ({
    slug: ["tin-tuc", n.id],
  }));

  return [{}, ...staticSlugs, ...productSlugs, ...newsSlugs];
}
