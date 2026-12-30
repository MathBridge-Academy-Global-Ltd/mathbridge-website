import { EmailLink, PhoneLink } from "@/components/legal/ContactLinks";
import { sectionId } from "@/lib/legal/sectionId";
import type { LegalDocument } from "@/types/legal";

const REFUND_ID = "refund";

export const refundPolicy: LegalDocument = {
  id: REFUND_ID,
  title: "Refund Policy",
  lastUpdated: "2026-12-30",
  sections: [
    {
      title: "Day pass",
      body: (
        <p>
          You may get a full refund if you ask before the class starts. There is no refund after it
          starts.
        </p>
      ),
    },
    {
      title: "Week, month and until-JAMB passes",
      body: (
        <ul>
          <li>Ask before your first class: full refund.</li>
          <li>
            Ask within 24 hours after your first class starts: refund less ₦500 for each class
            already held.
          </li>
          <li>
            Ask later than that: no refund, unless{" "}
            <a
              href={`#${sectionId(REFUND_ID, 3)}`}
              className="font-semibold text-primaryBlue underline decoration-primaryBlue/30 underline-offset-4 transition-colors hover:decoration-primaryBlue"
            >
              section 3
            </a>{" "}
            applies.
          </li>
        </ul>
      ),
    },
    {
      title: "When we are at fault",
      body: (
        <ul>
          <li>If we cancel a class, we add a replacement class to your pass.</li>
          <li>If we cannot provide a replacement, we refund that class.</li>
          <li>
            If you paid but we could not give you access, you may choose a replacement class or a
            refund.
          </li>
        </ul>
      ),
    },
    {
      title: "Payment errors",
      body: (
        <p>
          Duplicate payments are refunded in full. If you paid the wrong amount, we will refund it
          or help you complete the payment.
        </p>
      ),
    },
    {
      title: "How to ask",
      body: (
        <p>
          Send your name, phone number and payment reference to <PhoneLink /> or <EmailLink />. We
          reply within 1 working day. Approved refunds are sent within 7 working days to the payment
          method you used, where possible. Your bank may take longer to show the money.
        </p>
      ),
    },
    {
      title: "Your rights",
      body: (
        <p>
          Please contact us before raising a dispute with your bank, so we can help quickly. This
          policy does not remove your rights under Nigerian law.
        </p>
      ),
    },
  ],
};
