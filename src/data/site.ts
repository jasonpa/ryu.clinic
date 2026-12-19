// 사이트 전체 설정. Jekyll 의 _config.yml 에서 실제로 쓰이던 값만 옮겼다.
export const site = {
  url: "https://ryu.clinic",
  title: "Ryu Clinic",
  titleSeparator: "|",
  tagline: "Acupuncture & Herbal Medicine in Coquitlam",
  description:
    "Ryu Clinic offers evidence-informed acupuncture and herbal medicine in Coquitlam, serving patients from Port Moody and Vancouver with ICBC-covered treatment for chronic pain, sports injuries, and recovery.",
  locale: "en-US",
  authorName: "Jiman Ryu by Ryu Clinic",
  /** 모든 페이지의 og:image / twitter:image 기본값 */
  defaultImage: "/assets/images/LOGO-Final-Small.png",
  googleAnalytics: "G-TF9TS8YTKR",
  googleSiteVerification: "2z0vgw15ccv3kth2q85z1qi7supbo9",
  footerLinks: [
    { label: "Instagram", icon: "fab fa-fw fa-instagram", url: "https://instagram.com/ryu.clinic" },
    { label: "Threads", icon: "fab fa-fw fa-threads", url: "https://www.threads.net/@ryu.clinic" },
    { label: "WhatsApp", icon: "fab fa-fw fa-whatsapp", url: "https://wa.me/+16044692000" },
  ],
} as const;
