import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PersonalizationForm } from "./components/personalization-form";

export default function PersonalizePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              AI Portfolio Personalization
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Tailor your portfolio to a specific job. Provide a job posting URL to get AI-powered suggestions for your skills and project descriptions.
            </p>
          </div>
          <PersonalizationForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
