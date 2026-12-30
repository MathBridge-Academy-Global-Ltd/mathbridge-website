import { EmailLink, PhoneLink } from "@/components/legal/ContactLinks";
import { siteConfig } from "@/lib/siteConfig";
import type { LegalDocument } from "@/types/legal";

export const privacyPolicy: LegalDocument = {
  id: "privacy",
  title: "Privacy Policy",
  lastUpdated: "2026-12-30",
  sections: [
    {
      title: "Who we are",
      body: (
        <p>
          MathBridge Academy{siteConfig.businessAddress && `, ${siteConfig.businessAddress},`} is
          responsible for your personal data in the JamBridge programme. Contact: <PhoneLink />,{" "}
          <EmailLink />.
        </p>
      ),
    },
    {
      title: "What we collect",
      body: (
        <>
          <ul>
            <li>Name, email address and phone number</li>
            <li>Telegram username and account ID</li>
            <li>Payment reference, amount, date and pass bought</li>
            <li>Messages you send to us or post in class</li>
            <li>Parent or guardian contact details for students under 18</li>
          </ul>
          <p>We do not collect or store your card number, PIN or bank password.</p>
        </>
      ),
    },
    {
      title: "Why we use it",
      body: (
        <ul>
          <li>
            To provide classes, confirm payment and give support (to fulfil our agreement with you)
          </li>
          <li>To keep financial records (to meet legal duties)</li>
          <li>To prevent fraud and improve our classes (our legitimate interests)</li>
          <li>To send promotions, or use your name, photo or results (only with your consent)</li>
        </ul>
      ),
    },
    {
      title: "Who receives it",
      body: (
        <>
          <ul>
            <li>Paystack, to process payments</li>
            <li>Telegram, to host classes</li>
            <li>Tutors and staff who need it for their work</li>
            <li>Authorities, where the law requires it</li>
          </ul>
          <p>
            We do not sell your data. These services may store data outside Nigeria. They also have
            their own privacy policies.
          </p>
        </>
      ),
    },
    {
      title: "Class visibility and recordings",
      body: (
        <p>
          Other members may see your Telegram name, profile photo and messages. Classes may be
          recorded and shared with enrolled students.
        </p>
      ),
    },
    {
      title: "Students under 18",
      body: (
        <p>
          A parent or guardian must agree before a student under 18 enrols. They may contact us to
          see, correct or delete the student&rsquo;s data.
        </p>
      ),
    },
    {
      title: "How long we keep it",
      body: (
        <p>
          We keep student records for up to 12 months after the programme ends. We keep payment
          records for as long as the law requires.
        </p>
      ),
    },
    {
      title: "Security",
      body: (
        <p>
          We limit who can see your data and take reasonable steps to protect it. No system is
          completely secure. We will report a data breach where the law requires it.
        </p>
      ),
    },
    {
      title: "Your rights",
      body: (
        <p>
          You may ask to see, correct, delete or receive a copy of your data, object to its use, or
          withdraw consent. Contact us at <EmailLink />. You may also complain to the Nigeria Data
          Protection Commission.
        </p>
      ),
    },
    {
      title: "Changes",
      body: <p>We will publish any update to this policy.</p>,
    },
  ],
};
