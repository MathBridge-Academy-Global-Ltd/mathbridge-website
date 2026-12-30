/**
 * Central site configuration and SEO constants for MathBridge
 */

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.mathbridgeacademy.org";

// Ensure no trailing slash for consistent URL composition
export const siteUrl = rawSiteUrl.replace(/\/+$/, "");

export const siteConfig = {
  name: "MathBridge Academy",
  legalName: "MathBridge Academy Global Ltd",
  shortName: "MathBridge",
  url: siteUrl,
  ogImage: `${siteUrl}/og-image-mathbridge.png`,
  logo: `${siteUrl}/mathbridge-logo.png`,
  email: "mathbridge.ng@gmail.com",
  phone: "+2347048615201",
  displayPhone: "+234 704 861 5201",
  /** Shown in the terms and privacy policy; left out of the text while empty */
  businessAddress: "",
  whatsappNumber: "2347048615201",
  whatsappUrl: "https://wa.me/2347048615201",
  jambWhatsappUrl: "https://chat.whatsapp.com/FFzsZUeuvffLhZpslt4X3H?s=cl&p=i&mlu=4&ilr=4",
  telegramUrl: "https://t.me/JAMBRIDGE",
  instagramUrl: "https://www.instagram.com/mathbridge.academy",
  tiktokUrl: "https://www.tiktok.com/@mathbridge",

  defaultTitle: "MathBridge Academy | MathBridge Academy Global | 1-on-1 Online Tutoring",
  titleTemplate: "%s | MathBridge Academy",
  defaultDescription:
    "MathBridge Academy Global Ltd — premier 1-on-1 online tutoring for GCSE, WAEC, JAMB 2027, SAT & A-Levels. Search 'MathBridge', 'Mathbridge Academy' or 'Mathbridge Academy Global' to find us. Expert tutors in Maths, Physics, Chemistry, Biology & English.",

  keywords: [
    // ── Brand / Exact-Match Queries ──────────────────────────────────────────
    "MathBridge",
    "Mathbridge",
    "MathBridge Academy",
    "Mathbridge Academy",
    "MathBridge Academy Global",
    "Mathbridge Academy Global",
    "MathBridge Academy Global Ltd",
    "Mathbridge Academy Global Ltd",
    "MathBridge Online Tutoring",
    "MathBridge Tutors",
    "MathBridge tutor",
    "www.mathbridgeacademy.org",
    "mathbridgeacademy.org",
    "mathbridge academy website",
    "mathbridge academy official site",
    "mathbridge academy contact",
    "mathbridge academy review",
    "mathbridge academy global tutoring",
    "mathbridge tutor reviews",

    // ── Core Subject Keywords ────────────────────────────────────────────────
    "Online Maths Tutor",
    "Online Mathematics Tutoring",
    "GCSE Maths Tutor",
    "A-Level Maths Tutor",
    "Online Physics Tutor",
    "Online Chemistry Tutor",
    "GCSE Biology Tutor",
    "Online English Language Tutor",
    "STEM Tutoring Online",
    "online math tutoring",
    "private math tutor online",
    "best online math tutor",

    // ── Exam Boards & Qualifications ─────────────────────────────────────────
    "WAEC Online Tutoring",
    "WAEC Mathematics Prep",
    "JAMB 2027 Prep Group",
    "JAMB Online Tutorial",
    "JAMBRIDGE Telegram",
    "GCSE Online Tutoring UK",
    "IGCSE Tutors Online",
    "SAT Prep Tutoring",
    "Digital SAT Prep",
    "A-Levels Private Tutor",
    "KS1 KS2 KS3 Tutoring",
    "11 Plus Tutoring",
    "13 Plus Exam Prep",
    "NECO exam preparation",
    "JAMB CBT tutorial",
    "IELTS tutoring online",

    // ── Value Proposition & Intent ────────────────────────────────────────────
    "1-on-1 Online Tutoring",
    "Private Online Tutor Nigeria UK US",
    "Personalized Learning Program",
    "Affordable Online Tutoring",
    "Live Interactive Whiteboard Tutoring",
    "Best Online Tutors for Math and Science",
    "top rated online tutor Nigeria",
    "online tutor for secondary school",
    "online tutoring for Nigerian students",
    "online tutoring for UK students",
    "online tutoring for US students",
    "tutoring academy Nigeria",
    "tutoring academy UK",
    "online education Nigeria",
  ],

  locale: "en_US",
  creator: "MathBridge Academy Global Ltd",
  publisher: "MathBridge Academy Global Ltd",
};
