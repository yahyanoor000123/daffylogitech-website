import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        description="A concise template for DaffyLogitech. Replace it with legal text approved for your operating jurisdictions before launch."
        primaryLabel="Contact us"
        primaryHref="/contact"
      />
      <section className="section-space bg-white">
        <div className="prose-premium container-shell max-w-3xl space-y-9">
          <div>
            <h2>Information we collect</h2>
            <p>We may collect information submitted through contact forms, direct communications and normal website analytics.</p>
          </div>
          <div>
            <h2>How information is used</h2>
            <p>Information is used to respond to inquiries, evaluate projects, improve the website and maintain appropriate business records.</p>
          </div>
          <div>
            <h2>Data sharing and security</h2>
            <p>We do not sell personal information. Information may be processed by trusted service providers supporting hosting, communications and business operations.</p>
          </div>
          <div>
            <h2>Your choices</h2>
            <p>You may contact DaffyLogitech to request access, correction or deletion where applicable under relevant law.</p>
          </div>
        </div>
      </section>
    </>
  );
}
