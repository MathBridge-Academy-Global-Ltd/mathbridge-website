"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { CircleAlert, CircleCheck, CircleX, Clock, LoaderCircle, type LucideIcon } from "lucide-react";
import { TelegramIcon } from "@/components/icons";
import { EmailLink, PhoneLink } from "@/components/legal/ContactLinks";
import PassSummary from "@/components/jamb/PassSummary";
import { getPaymentStatus, type PaymentStatus } from "@/lib/jamb/paymentStatus";
import { getClassesBetween, passes } from "@/lib/jamb/schedule";

const CHECK_EVERY_MS = 4000;

const buttonClass =
  "inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-emerald-800 px-6 py-4 text-base font-bold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800";

interface ResultCardProps {
  Icon: LucideIcon;
  iconClass: string;
  title: string;
  children?: ReactNode;
}

function ResultCard({ Icon, iconClass, title, children }: ResultCardProps) {
  return (
    <div className="rounded-lg border-2 border-emerald-800 bg-white p-5 leading-relaxed text-gray/80 sm:p-7">
      <Icon size={40} aria-hidden="true" className={iconClass} />
      <h2 className="mt-4 text-2xl font-extrabold text-gray">{title}</h2>
      <div className="mt-3 space-y-5">{children}</div>
    </div>
  );
}

function Reference({ value }: { value: string }) {
  return (
    <p className="text-sm">
      Payment reference: <strong className="break-all text-gray">{value}</strong>
    </p>
  );
}

function Support() {
  return (
    <p>
      Contact us on <PhoneLink /> or <EmailLink />.
    </p>
  );
}

function Result({ reference, status }: { reference: string; status: PaymentStatus | null }) {
  switch (status?.state) {
    case undefined:
      return (
        <ResultCard
          Icon={LoaderCircle}
          iconClass="text-emerald-800 motion-safe:animate-spin"
          title="Checking your payment"
        />
      );
    case "confirmed":
      return (
        <ResultCard Icon={CircleCheck} iconClass="text-emerald-700" title="Payment confirmed">
          <PassSummary
            pass={passes.find((pass) => pass.id === status.passType)}
            classes={getClassesBetween(status.firstClass, status.lastClass)}
          />
          {status.telegramUrl ? (
            <a href={status.telegramUrl} target="_blank" rel="noopener noreferrer" className={buttonClass}>
              <TelegramIcon size={20} />
              Open in Telegram
            </a>
          ) : (
            <>
              <p>
                To get your Telegram link, open this page in the browser you paid with. If that does
                not work, send us your payment reference.
              </p>
              <Support />
            </>
          )}
          <Reference value={reference} />
        </ResultCard>
      );
    case "waiting":
      return (
        <ResultCard Icon={Clock} iconClass="text-amber-600" title="Waiting for your bank">
          <p>
            Bank transfers can take a few minutes. This page checks again by itself, so keep it open
            and do not pay again.
          </p>
          <Reference value={reference} />
        </ResultCard>
      );
    case "failed":
      return (
        <ResultCard Icon={CircleX} iconClass="text-red-700" title="Payment not completed">
          <p>Your pass has not been created. You can try again.</p>
          <Link href="/jamb#enrol" className={buttonClass}>
            Try again
          </Link>
          <p>
            Already enrolled?{" "}
            <Link href="/jamb/my-pass" className="font-bold text-emerald-800 underline underline-offset-4">
              Renew your pass
            </Link>
          </p>
          <p className="text-sm">If money left your account, contact us before you pay again.</p>
          <Support />
          <Reference value={reference} />
        </ResultCard>
      );
    case "review":
    case "support":
      return (
        <ResultCard Icon={CircleAlert} iconClass="text-amber-600" title="We need to check this payment">
          <p>Send us the payment reference below and we will help you. Please do not pay again.</p>
          <Reference value={reference} />
          <Support />
        </ResultCard>
      );
  }
}

export default function PaymentResult({ reference }: { reference?: string }) {
  const [status, setStatus] = useState<PaymentStatus | null>(null);

  useEffect(() => {
    if (!reference) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;

    const check = async () => {
      let isSettled = false;
      try {
        const next = await getPaymentStatus(reference);
        if (cancelled) return;
        setStatus(next);
        isSettled = next.state !== "waiting";
      } catch {
        // A dropped connection is not a failed payment, so check again
      }
      if (!cancelled && !isSettled) timer = setTimeout(check, CHECK_EVERY_MS);
    };
    check();

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [reference]);

  if (!reference) {
    return (
      <ResultCard Icon={CircleAlert} iconClass="text-amber-600" title="No payment to show">
        <p>This page needs the link Paystack sends you back to after you pay.</p>
        <Link href="/jamb#enrol" className={buttonClass}>
          Choose a pass
        </Link>
        <p>Paid already and need help?</p>
        <Support />
      </ResultCard>
    );
  }

  return (
    <div aria-live="polite">
      <Result key={reference} reference={reference} status={status} />
    </div>
  );
}
