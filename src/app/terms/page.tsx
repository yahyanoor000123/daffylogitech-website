import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of use"
        description="A concise website terms template. Replace it with legal text approved for your company and operating jurisdictions before launch."
        primaryLabel="Contact us"
        primaryHref="/contact"
      />
      <section className="section-space bg-white">
        <div className="prose-premium container-shell max-w-3xl space-y-9">
          <div>
            <h2>Website use</h2>
            <p>This website provides general information about DaffyLogitech capabilities, products and services. Content may change without notice.</p>
          </div>
          <div>
            <h2>Intellectual property</h2>
            <p>Brand assets, visual design, copy, software demonstrations and other website content are protected by applicable intellectual property rights.</p>
          </div>
          <div>
            <h2>No warranty</h2>
            <p>Website information is provided for general informational purposes and does not constitute a binding proposal, warranty or professional advice.</p>
          </div>
          <div>
            <h2>Project agreements</h2>
            <p>Any services, products or deliverables are governed only by a separately executed agreement between the relevant parties.</p>
          </div>
        </div>
      </section>
    </>
  );
}
