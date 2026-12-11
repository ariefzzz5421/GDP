import { GDP_TAPE, GLOBE_LABEL_YEAR } from "@/lib/data/globe-labels";
import { compact } from "@/lib/data/model";

/** Running tape: top 20 countries by GDP (World Bank, latest dataset year). */
export default function GdpTape() {
  const items = [...GDP_TAPE, ...GDP_TAPE];
  return (
    <div className="gdp-tape" aria-label={`Top 20 countries by GDP, ${GLOBE_LABEL_YEAR}, World Bank`}>
      <span className="gdp-tape-tag">TOP 20 GDP · {GLOBE_LABEL_YEAR}</span>
      <div className="gdp-tape-viewport">
        <div className="gdp-tape-track">
          {items.map((c, i) => (
            <span className="gdp-tape-item" key={`${c.code}-${i}`} aria-hidden={i >= GDP_TAPE.length}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/flags/${c.iso2}.svg`} alt="" width={20} height={15} />
              <b>#{c.rank}</b> {c.name} <strong>{compact(c.gdp)}</strong>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
