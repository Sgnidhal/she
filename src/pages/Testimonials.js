export default function Testimonials() {
  const t = [
    { author: 'Amina B.', text: 'The training and dashboard saved us time and increased yields.' },
    { author: 'Khaled M.', text: 'Support is responsive and the ROI was clear in 3 months.' }
  ];

  return (
    <section className="section">
      <div className="container">
        <h2>Testimonials</h2>
        <div style={{marginTop:16}}>
          {t.map((item, i) => (
            <div className="card" style={{marginBottom:12}} key={i}>
              <p style={{marginBottom:8}}>"{item.text}"</p>
              <div style={{fontWeight:700}}>- {item.author}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
