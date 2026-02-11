import CarsHero from "@/components/CarsHero";
import { Suspense } from "react";

export default function CarsPage() {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <CarsHero />
      </Suspense>
    </main>
  );
}
