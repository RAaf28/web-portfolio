import { RaflyOSShell } from "@/components/RaflyOSShell";
import { PortfolioFallback } from "@/components/fallback/PortfolioFallback";

export default function Home() {
  return (
    <>
      <RaflyOSShell />
      <noscript>
        <PortfolioFallback />
      </noscript>
    </>
  );
}
