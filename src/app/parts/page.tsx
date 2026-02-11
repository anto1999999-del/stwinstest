// /root/s-twins/s-twins-web/src/app/parts/page.tsx
import { Suspense } from "react";
import PartsHeroClient from "./PartsHeroClient";

export const dynamic = "force-dynamic"; // keeps this route fully dynamic

export default function PartsPage() {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <PartsHeroClient />
      </Suspense>
    </main>
  );
}
