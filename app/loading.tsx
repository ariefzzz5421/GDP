import BrandMatrixLoader from "@/components/BrandMatrixLoader";

export default function Loading() {
  return (
    <main id="main" className="page">
      <p className="eyebrow">GLOBAL ECONOMIC OBSERVATORY</p>
      <h1>Taking the longer view.</h1>
      <div className="loading">
        <BrandMatrixLoader size="lg" label="Loading the observatory…" />
      </div>
    </main>
  );
}
