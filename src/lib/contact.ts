import { ORGANIZATION_NAME } from "./seo";

export { ORGANIZATION_NAME };

export const CONTACT_ADDRESS =
  "1218 đường Phạm Hùng, Khu Phố 5, Phường Bà Rịa, Thành phố Hồ Chí Minh";

export const CONTACT_ADDRESS_SHORT = "Phường Bà Rịa, TP HCM";

export const CONTACT_PHONE = "0965 066 777";
export const CONTACT_PHONE_TEL = "+84965066777";
export const CONTACT_EMAIL = "htxvungtaugf@gmail.com";
export const CONTACT_ZALO_URL = "https://zalo.me/0965066777";
export const CONTACT_FACEBOOK_URL = "https://www.facebook.com/vungtaugf";
export const CONTACT_TIKTOK_URL = "https://www.tiktok.com/@vungtaugf";

export const CONTACT_HOURS_WEEKDAY = "Thứ 2 – Thứ 7: 08:00 – 17:30";
export const CONTACT_HOURS_SUNDAY = "Chủ nhật: 08:00 – 12:00";
export const CONTACT_RESPONSE_PROMISE =
  "Chúng tôi thường phản hồi trong vòng 15 phút — Hotline & Zalo hỗ trợ 24/7";

const mapsQuery = encodeURIComponent(CONTACT_ADDRESS);

export const CONTACT_MAPS_EMBED_URL =
  `https://maps.google.com/maps?q=${mapsQuery}&z=16&output=embed`;

export const CONTACT_MAPS_DIRECTIONS_URL =
  `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;

export const CONTACT_FAQ_ITEMS = [
  {
    question: "Tôi có thể mua xe VinFast trả góp không?",
    answer:
      "Có. Vũng Tàu GF hỗ trợ tư vấn gói vay qua ngân hàng đối tác, thủ tục gọn và báo giá minh bạch trước ký hợp đồng.",
  },
  {
    question: "Đăng ký tài xế XanhSM qua HTX mất bao lâu?",
    answer:
      "Thông thường 1–3 ngày làm việc sau khi đủ hồ sơ. Nhân viên HTX hỗ trợ hoàn tất thủ tục và hướng dẫn tải ứng dụng.",
  },
  {
    question: "Có được lái thử xe trước khi mua không?",
    answer:
      `Có. Bạn đăng ký lái thử miễn phí qua hotline ${CONTACT_PHONE} hoặc form liên hệ — chúng tôi sắp lịch và chuẩn bị xe phù hợp.`,
  },
  {
    question: "Showroom mở cửa những ngày nào?",
    answer:
      "Thứ 2 – Thứ 7: 08:00 – 17:30; Chủ nhật: 08:00 – 12:00. Ngoài giờ vẫn có thể nhắn Zalo, chúng tôi phản hồi sớm nhất có thể.",
  },
  {
    question: "Bảo hành xe VinFast thực hiện ở đâu?",
    answer:
      "Xe bảo hành chính hãng tại hệ thống VinFast. Vũng Tàu GF tư vấn lịch bảo dưỡng và hỗ trợ đặt lịch tại xưởng ủy quyền gần bạn.",
  },
] as const;

export function dispatchConsultationPopup(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("openConsultationPopup"));
  }
}
