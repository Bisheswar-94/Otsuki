export function ShoeVisual() {
  return <div className="shoe-canvas" aria-label="Licensed sneaker reference photo for the OTSUKI design preview">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className="hero-shoe" src="/products/reference/studio-sneakers.jpg" alt="Licensed reference photo showing white high-top sneakers in a dark studio" />
    <span className="drag-hint">PHOTO STUDY / CONCEPT PREVIEW</span>
  </div>;
}
