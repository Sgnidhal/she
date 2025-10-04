export default function PackageCard({ title, price, duration, features }) {
  return (
    <div className="card">
      <h3 style={{marginTop:0}}>{title}</h3>
      <p style={{fontSize:18, fontWeight:700}}>{price} <span style={{fontSize:12, fontWeight:400}}> / {duration}</span></p>
      <ul>
        {features.map((f, i) => <li key={i}>{f}</li>)}
      </ul>
      <div style={{marginTop:12}}>
        <button className="btn" onClick={() => alert(`Subscribe requested: ${title}`)}>Subscribe</button>
      </div>
    </div>
  );
}
