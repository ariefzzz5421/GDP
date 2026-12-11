import ProjectionExplorer from "@/components/ProjectionExplorer";

export const metadata = { title: "Projection 2050 — GDP" };

export default function Projection() {
  return (
    <main id="main" className="page projection-page">
      <p className="eyebrow">PROJECTION · TO 2050</p>
      <h1>
        The next
        <br />
        economic order.
      </h1>
      <p className="intro">
        Where the big long-term models see the world economy heading — sourced
        projections, labelled by basis, scrubbed year by year.
      </p>
      <ProjectionExplorer />
    </main>
  );
}
