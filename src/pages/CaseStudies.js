export default function CaseStudies() {
  const studies = [
    { title: 'Olive Farm - Tunisia', summary: 'Yield +28% in 6 months after implementing schedules and worker training.' },
    { title: 'Greenhouse - Morocco', summary: 'Water use down 22% and worker retention improved.' }
  ];

  return (
    <section className="section">
      <div className="container">
        <h2>Case Studies</h2>
        <div style={{marginTop:16}} className="grid-3">
          {studies.map((s, i) => (
            <div className="card" key={i}>
              <h3 style={{marginTop:0}}>{s.title}</h3>
              <p>{s.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
