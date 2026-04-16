import Link from "next/link";
import { BUSINESS } from "@/lib/constants";

export default function PrivacyPolicyPage() {
  return (
  <main className="min-h-screen bg-background pt-32 sm:pt-40 pb-40 px-6">
      <div className="container max-w-4xl mx-auto">
        
        <p className="text-electric font-bold tracking-[0.3em] uppercase text-xs flex items-center gap-2 mb-4">
          <span className="w-6 h-[1px] bg-electric"></span> Legal
        </p>
        
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4 tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-muted text-sm font-light mb-12">
          Last updated: April 13, 2026
        </p>

        {/* The Text Content Block */}
        <div className="space-y-8 text-muted font-light leading-relaxed">
          <p>
            This Privacy Notice for {BUSINESS.owner} (doing business as {BUSINESS.name}) (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), describes how and why we might access, collect, store, use, and/or share (&quot;process&quot;) your personal information when you use our services (&quot;Services&quot;), including when you visit our website at <Link href={BUSINESS.siteUrl} className="text-electric hover:underline">{BUSINESS.siteUrl}</Link> or engage with us in other related ways.
          </p>

          <h2 className="text-2xl font-heading font-bold text-foreground pt-6 border-t border-white/10">
            1. What Information Do We Collect?
          </h2>
          <p>
            <strong>Personal information you disclose to us:</strong> We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our products and Services. The personal information we collect may include names, phone numbers, email addresses, contact preferences, and mailing addresses. We do not process sensitive information.
          </p>
          <p>
            <strong>Information automatically collected:</strong> Some information — such as your Internet Protocol (IP) address and/or browser and device characteristics — is collected automatically when you visit our Services. This information does not reveal your specific identity but may include device and usage information.
          </p>

          <h2 className="text-2xl font-heading font-bold text-foreground pt-6 border-t border-white/10">
            2. How Do We Process Your Information?
          </h2>
          <p>
            We process your personal information for a variety of reasons, depending on how you interact with our Services, including:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>To deliver and facilitate delivery of services to the user.</li>
            <li>To respond to user inquiries and offer support.</li>
            <li>To request feedback and contact you about your use of our Services.</li>
            <li>To send you marketing and promotional communications (you can opt out at any time).</li>
            <li>To evaluate and improve our Services, products, marketing, and your experience.</li>
          </ul>

          <h2 className="text-2xl font-heading font-bold text-foreground pt-6 border-t border-white/10">
            3. When and With Whom Do We Share Your Information?
          </h2>
          <p>
            We may share information in specific situations, such as Business Transfers. We may share or transfer your information in connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business to another company.
          </p>

          <h2 className="text-2xl font-heading font-bold text-foreground pt-6 border-t border-white/10">
            4. How Long Do We Keep Your Information?
          </h2>
          <p>
            We will only keep your personal information for as long as it is necessary for the purposes set out in this Privacy Notice, unless a longer retention period is required or permitted by law. When we have no ongoing legitimate business need to process your personal information, we will either delete or anonymize such information.
          </p>

          <h2 className="text-2xl font-heading font-bold text-foreground pt-6 border-t border-white/10">
            5. Do We Collect Information From Minors?
          </h2>
          <p>
            We do not knowingly collect data from or market to children under 18 years of age. By using the Services, you represent that you are at least 18 or that you are the parent or guardian of such a minor and consent to such minor dependent’s use of the Services.
          </p>

          <h2 className="text-2xl font-heading font-bold text-foreground pt-6 border-t border-white/10">
            6. What Are Your Privacy Rights?
          </h2>
          <p>
            <strong>Withdrawing your consent:</strong> If we are relying on your consent to process your personal information, you have the right to withdraw your consent at any time by contacting us.
          </p>
          <p>
            <strong>Opting out of marketing:</strong> You can unsubscribe from our marketing and promotional communications at any time by clicking the unsubscribe link in emails, replying &quot;STOP&quot; to SMS messages, or contacting us. No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.
          </p>

          <h2 className="text-2xl font-heading font-bold text-foreground pt-6 border-t border-white/10">
            7. Controls for Do-Not-Track Features
          </h2>
          <p>
            Most web browsers and some mobile operating systems include a Do-Not-Track (&quot;DNT&quot;) feature. At this stage, no uniform technology standard for recognizing and implementing DNT signals has been finalized. As such, we do not currently respond to DNT browser signals.
          </p>

          <h2 className="text-2xl font-heading font-bold text-foreground pt-6 border-t border-white/10">
            8. Contact Us
          </h2>
          <p>
            If you have questions or comments about this notice, you may contact us using the following information:
          </p>
          <div className="bg-surface border border-white/10 p-6 rounded-xl mt-4 space-y-2">
            <p className="font-bold text-foreground">{BUSINESS.name}</p>
            <p>{BUSINESS.address}</p>
            <p>{BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}</p>
            <p>Phone: {BUSINESS.phone}</p>
            <p>Email: <a href={`mailto:${BUSINESS.email}`} className="text-electric hover:underline">{BUSINESS.email}</a></p>
          </div>

        </div>
      </div>
    </main>
  );
}
