import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center bg-cream-50 pt-28">
      <div className="container-shell py-20 text-center">
        <span className="eyebrow">404 — Page not found</span>
        <h1 className="page-title mx-auto mt-7 max-w-4xl">This route has moved off the map.</h1>
        <p className="body-large mx-auto mt-6 max-w-xl">
          Return to the DaffyLogitech home page or explore our solutions.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/">Back home</Button>
          <Button href="/solutions" variant="secondary">Explore solutions</Button>
        </div>
      </div>
    </section>
  );
}
