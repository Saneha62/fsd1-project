export default function SeatLayoutConfig() {
  return (
    <div className="page owner-page">
      <div className="page-header">
        <div>
          <h2>Seat Layout Configuration</h2>
          <p>Configure seat rows, special access, and layout for each screen.</p>
        </div>
      </div>
      <div className="layout-preview">
        <div className="layout-row">A1 A2 A3 A4 A5 A6</div>
        <div className="layout-row">B1 B2 B3 B4 B5 B6</div>
        <div className="layout-row">C1 C2 C3 C4 C5 C6</div>
      </div>
    </div>
  );
}
