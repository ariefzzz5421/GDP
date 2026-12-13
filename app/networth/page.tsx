import NetworthExplorer from "@/components/NetworthExplorer";

export const metadata = { title: "Networth — GDP" };

export default function Networth() {
  return (
    <main id="main" className="page projection-page">
      <p className="eyebrow">NETWORTH · WEALTH TIERS</p>
      <h1>
        How many people
        <br />
        hold how much?
      </h1>
      <p className="intro">
        From HNWI to billionaire — and beyond. How many people sit in each
        wealth tier, which countries they live in, and what share of the
        world&apos;s tier each country holds.
      </p>
      <NetworthExplorer />
    </main>
  );
}
