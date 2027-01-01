import Navbar from "@/components/Navbar";
import { SeoHead } from "@/components/seo/SeoHead";
import { useI18n } from "@/lib/i18n";
import type { Language } from "@/lib/i18n/types";

const EMAIL = "supports@thgfulfill.com";

interface Section {
  heading: string;
  text?: string;
  items?: string[];
  note?: string;
}

interface Content {
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: Section[];
  contact: { heading: string; lines: string[] };
}

// Privacy policy of the internal Meta app "THG Marketing Hub", not of this website.
// It states what that app reads, so update it before the app starts reading anything new.
const CONTENT: Record<Language, Content> = {
  vi: {
    title: "Chính sách quyền riêng tư của THG Marketing Hub",
    description: "THG Marketing Hub đọc dữ liệu nào từ Facebook và Instagram của TH Group, dùng để làm gì, và cách yêu cầu xoá dữ liệu.",
    updated: "Cập nhật: 01/01/2027",
    intro:
      "THG Marketing Hub là công cụ nội bộ của CÔNG TY TNHH QUỐC ANH GLOBAL (TH Group). Nhân viên của chúng tôi dùng công cụ này để đăng bài và xem số liệu trên các Trang Facebook và tài khoản Instagram của chính TH Group. Công cụ không mở cho người ngoài đăng nhập.",
    sections: [
      {
        heading: "Dữ liệu chúng tôi đọc từ Facebook và Instagram",
        text: "Chỉ từ các Trang và tài khoản của TH Group:",
        items: [
          "nội dung, thời gian đăng và đường dẫn của bài viết;",
          "tổng số lượt xem, lượt tiếp cận, cảm xúc, bình luận và chia sẻ của từng bài;",
          "tổng số người theo dõi.",
        ],
        note: "Đây là số tổng. Chúng tôi không thu thập tên, hồ sơ, tin nhắn hay nội dung bình luận của người tương tác với bài viết.",
      },
      {
        heading: "Chúng tôi dùng dữ liệu để làm gì",
        items: [
          "đăng và hẹn giờ bài viết lên Trang của TH Group;",
          "đo hiệu quả bài viết và lập báo cáo nội bộ;",
          "lên kế hoạch nội dung.",
        ],
        note: "Chúng tôi không bán dữ liệu này và không dùng nó để nhắm quảng cáo tới từng cá nhân.",
      },
      {
        heading: "Chia sẻ với bên thứ ba",
        text: "Khi phân tích hiệu quả, nội dung bài viết và số liệu tổng có thể được gửi tới nhà cung cấp dịch vụ trí tuệ nhân tạo mà chúng tôi sử dụng (hiện tại là DeepSeek). Ngoài ra, chúng tôi chỉ cung cấp dữ liệu khi pháp luật yêu cầu.",
      },
      {
        heading: "Lưu trữ và bảo vệ",
        text: "Dữ liệu nằm trên máy chủ do TH Group quản lý. Chỉ nhân viên được cấp quyền mới xem được. Chúng tôi giữ dữ liệu trong thời gian cần cho báo cáo nội bộ.",
      },
      {
        heading: "Yêu cầu xoá dữ liệu",
        text: `Gửi email tới ${EMAIL} với tiêu đề "Yêu cầu xoá dữ liệu", kèm đường dẫn bài viết hoặc thông tin liên quan. Chúng tôi trả lời trong vòng 30 ngày.`,
      },
    ],
    contact: {
      heading: "Liên hệ",
      lines: [
        "CÔNG TY TNHH QUỐC ANH GLOBAL",
        "Tầng trệt, Tòa nhà More Building, 40A-40B Út Tịch, Phường Tân Sơn Nhất, TP Hồ Chí Minh",
        "Hotline: 0335.124.089",
      ],
    },
  },
  en: {
    title: "THG Marketing Hub Privacy Policy",
    description: "What THG Marketing Hub reads from TH Group's own Facebook and Instagram accounts, how it is used, and how to request data deletion.",
    updated: "Last updated: January 1, 2027",
    intro:
      "THG Marketing Hub is an internal tool of QUOC ANH GLOBAL CO., LTD (TH Group). Our staff use it to publish posts and review performance on TH Group's own Facebook Pages and Instagram accounts. It is not open to the public for sign-in.",
    sections: [
      {
        heading: "Data we read from Facebook and Instagram",
        text: "Only from Pages and accounts owned by TH Group:",
        items: [
          "post content, publishing time and link;",
          "total views, reach, reactions, comments and shares for each post;",
          "total follower count.",
        ],
        note: "These are totals. We do not collect the names, profiles, messages or comment text of people who interact with our posts.",
      },
      {
        heading: "How we use it",
        items: [
          "to publish and schedule posts on TH Group's Pages;",
          "to measure post performance and prepare internal reports;",
          "to plan content.",
        ],
        note: "We do not sell this data or use it to target ads at individuals.",
      },
      {
        heading: "Sharing with third parties",
        text: "When we analyse performance, post content and total figures may be sent to the artificial intelligence provider we use (currently DeepSeek). Otherwise, we disclose data only when required by law.",
      },
      {
        heading: "Storage and security",
        text: "Data is kept on servers managed by TH Group. Only authorised staff can view it. We keep it for as long as it is needed for internal reporting.",
      },
      {
        heading: "Data deletion requests",
        text: `Email ${EMAIL} with the subject "Data deletion request" and include the post link or other relevant details. We reply within 30 days.`,
      },
    ],
    contact: {
      heading: "Contact",
      lines: [
        "QUOC ANH GLOBAL CO., LTD",
        "Ground floor, More Building, 40A-40B Ut Tich, Tan Son Nhat Ward, Ho Chi Minh City, Vietnam",
        "Hotline: +84 335 124 089",
      ],
    },
  },
  zh: {
    title: "THG Marketing Hub 隐私政策",
    description: "THG Marketing Hub 从 TH Group 自有的 Facebook 和 Instagram 账号读取哪些数据、用途，以及如何申请删除数据。",
    updated: "更新日期：2027年1月1日",
    intro:
      "THG Marketing Hub 是 QUOC ANH GLOBAL CO., LTD（TH Group）的内部工具。我们的员工用它在 TH Group 自有的 Facebook 主页和 Instagram 账号上发布帖子并查看数据。该工具不向外部人员开放登录。",
    sections: [
      {
        heading: "我们从 Facebook 和 Instagram 读取的数据",
        text: "仅来自 TH Group 自有的主页和账号：",
        items: ["帖子内容、发布时间和链接；", "每篇帖子的浏览、触达、心情、评论和分享总数；", "粉丝总数。"],
        note: "以上均为总数。我们不收集与帖子互动者的姓名、个人资料、消息或评论内容。",
      },
      {
        heading: "数据用途",
        items: ["在 TH Group 主页上发布和定时发布帖子；", "衡量帖子效果并编制内部报告；", "规划内容。"],
        note: "我们不出售这些数据，也不会用其向个人定向投放广告。",
      },
      {
        heading: "与第三方共享",
        text: "在分析效果时，帖子内容和汇总数据可能会发送给我们使用的人工智能服务提供商（目前为 DeepSeek）。除此之外，我们仅在法律要求时提供数据。",
      },
      {
        heading: "存储与保护",
        text: "数据存放在由 TH Group 管理的服务器上，仅获授权的员工可以查看。我们在内部报告所需的期限内保留数据。",
      },
      {
        heading: "申请删除数据",
        text: `请发送邮件至 ${EMAIL}，主题为“Data deletion request”，并附上帖子链接或相关信息。我们会在 30 天内回复。`,
      },
    ],
    contact: {
      heading: "联系方式",
      lines: [
        "QUOC ANH GLOBAL CO., LTD",
        "Ground floor, More Building, 40A-40B Ut Tich, Tan Son Nhat Ward, Ho Chi Minh City, Vietnam",
        "热线：+84 335 124 089",
      ],
    },
  },
};

const PrivacyPage = () => {
  const { language } = useI18n();
  const content = CONTENT[language];

  return (
    <div className="min-h-screen bg-[#f5f0e8]">
      <SeoHead title={`${content.title} | TH Group`} description={content.description} path="/privacy" />
      <Navbar />
      <main className="max-w-[760px] mx-auto px-4 sm:px-6 pt-28 pb-20 text-base leading-relaxed text-navy notranslate">
        <h1 className="text-2xl sm:text-3xl font-semibold mb-2">{content.title}</h1>
        <p className="text-sm text-muted-foreground mb-6">{content.updated}</p>
        <p>{content.intro}</p>

        {content.sections.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="text-lg font-semibold mb-2">{section.heading}</h2>
            {section.text && <p>{section.text}</p>}
            {section.items && (
              <ul className="list-disc pl-6 my-2 space-y-1">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.note && <p>{section.note}</p>}
          </section>
        ))}

        <section className="mt-8">
          <h2 className="text-lg font-semibold mb-2">{content.contact.heading}</h2>
          {content.contact.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <p>
            Email:{" "}
            <a href={`mailto:${EMAIL}`} className="underline underline-offset-2">
              {EMAIL}
            </a>
          </p>
        </section>
      </main>
    </div>
  );
};

export default PrivacyPage;
