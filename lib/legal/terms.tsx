import { EmailLink, PhoneLink } from "@/components/legal/ContactLinks";
import PassTable from "@/components/legal/PassTable";
import { siteConfig } from "@/lib/siteConfig";
import type { LegalDocument } from "@/types/legal";

export const termsOfService: LegalDocument = {
  id: "terms",
  title: "Terms of Service",
  lastUpdated: "2026-12-30",
  sections: [
    {
      title: "About us",
      body: (
        <p>
          JamBridge 2027 is an online JAMB UTME preparation programme run by MathBridge Academy
          {siteConfig.businessAddress && `, ${siteConfig.businessAddress}`}. Contact: <PhoneLink />,{" "}
          <EmailLink />. By buying a pass or joining a class, you agree to these terms.
        </p>
      ),
    },
    {
      title: "Not connected to JAMB",
      body: (
        <p>MathBridge Academy is independent. We are not affiliated with or endorsed by JAMB.</p>
      ),
    },
    {
      title: "Who can enrol",
      body: (
        <p>
          If you are under 18, a parent or guardian must agree to these terms and approve your
          enrolment and payment.
        </p>
      ),
    },
    {
      title: "Classes",
      body: (
        <p>
          Classes hold on Telegram from 7:00 to 9:00 pm, Monday to Saturday, one subject a day.
          Subjects are Use of English, Mathematics, Physics, Chemistry and Biology. We may change a
          tutor, subject or time when necessary and will announce changes in the class group.
        </p>
      ),
    },
    {
      title: "Passes and prices",
      body: (
        <>
          <PassTable />
          <p>
            Passes cover class days in a row. Classes you miss are not carried forward. Passes do
            not renew automatically. A price change does not affect a pass you have already bought.
          </p>
        </>
      ),
    },
    {
      title: "Payment and access",
      body: (
        <p>
          Payments are processed by Paystack. We give access after confirming payment, so please pay
          by 6:00 pm for that day&rsquo;s class. A payment made after class ends covers the next
          class. Each pass is for one person and one Telegram account.
        </p>
      ),
    },
    {
      title: "Your responsibilities",
      body: (
        <>
          <p>You must not:</p>
          <ul>
            <li>share your access, group link, notes or recordings</li>
            <li>record, copy or sell our classes or materials</li>
            <li>insult, harass or threaten anyone</li>
            <li>post spam, adverts or examination malpractice material</li>
          </ul>
          <p>
            We shall remove anyone who breaks these rules. 
          </p>
        </>
      ),
    },
    {
      title: "Our materials",
      body: (
        <p>
          Classes, notes and recordings belong to MathBridge Academy or their owners. You may use
          them only for your own study.
        </p>
      ),
    },
    {
      title: "Results",
      body: (
        <p>We work to help you prepare, but we do not guarantee any score or admission.</p>
      ),
    },
    {
      title: "Interruptions",
      body: (
        <p>
          You are responsible for your own device, data and internet connection. If we cannot hold a
          class, we will add a replacement class to your pass.
        </p>
      ),
    },
    {
      title: "Our liability",
      body: (
        <p>
          To the extent the law allows, our total liability to you is limited to the amount you paid
          for your pass. Nothing in these terms removes your rights under Nigerian law.
        </p>
      ),
    },
    {
      title: "Changes and disputes",
      body: (
        <p>
          We may update these terms and will publish the new version. Please contact us first so we
          can try to resolve any complaint. Nigerian law applies to these terms.
        </p>
      ),
    },
  ],
};
