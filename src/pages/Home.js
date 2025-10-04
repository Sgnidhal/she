import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1 style={{fontSize:36, marginBottom:8}}>Empowering Smart Agriculture</h1>
          <p style={{maxWidth:720, margin:'0 auto 18px'}}>She Frame helps farms grow sustainably — training, monitoring, and digital tools that improve yields and support women in agriculture.</p>
          <Link to="/packages" className="btn">Explore Packages</Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Why choose She Frame?</h2>
          <div className="grid-3" style={{marginTop:16}}>
            <div className="card">
              <h4>Better yields</h4>
              <p>Data-driven interventions to increase productivity and reduce waste.</p>
            </div>
            <div className="card">
              <h4>Worker training</h4>
              <p>On-site and digital training to improve safety and efficiency.</p>
            </div>
            <div className="card">
              <h4>Sustainability</h4>
              <p>Promote practices that are kinder to the land and profitable for owners.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
