import CTAForm from "@/components/CTAForm";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import ProblemSolution from "@/components/ProblemSolution";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProblemSolution />
      <Process />
      <FAQ />
      <CTAForm />
    </main>
  );
}
