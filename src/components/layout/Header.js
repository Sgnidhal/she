import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div style={{display:'flex', alignItems:'center', gap:12}}>
          <div style={{width:46, height:46, borderRadius:8, background:'white', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--primary)', fontWeight:700}}>
            SF
          </div>
          <div>
            <Link to="/" style={{color:'white', textDecoration:'none', fontSize:18, fontWeight:800}}>She Frame</Link>
            <div style={{fontSize:12, opacity:0.9}}>Smart farms · Women empowerment</div>
          </div>
        </div>

        <nav className="header-nav">
          <Link to="/">Home</Link>
          <Link to="/packages">Packages</Link>
          <Link to="/case-studies">Case Studies</Link>
          <Link to="/testimonials">Testimonials</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
