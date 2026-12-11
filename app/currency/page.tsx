import CurrencyExplorer from "@/components/CurrencyExplorer";

export const metadata = { title: "Currency — GDP" };

export default function Currency() {
  return (
    <main id="main" className="page projection-page">
      <p className="eyebrow">CURRENCY · VS USD</p>
      <h1>
        Every economy,
        <br />
        priced in dollars.
      </h1>
      <p className="intro">
        The top 30 economies&apos; currencies against the US dollar — ECB
        reference rates since 2016, scrubbed, zoomed and panned by hand.
      </p>
      <CurrencyExplorer />
    </main>
  );
}
