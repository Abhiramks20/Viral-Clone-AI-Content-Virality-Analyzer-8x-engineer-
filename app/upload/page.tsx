import { SiteHeader } from "@/components/layout/site-header";
import { UploadForm } from "@/components/upload/upload-form";

export default function UploadPage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <section className="container py-14">
        <UploadForm />
      </section>
    </main>
  );
}
