import PackageCard from '../components/layout/PackageCard';

export default function Packages() {
  const packs = [
    { title: 'Basic', price: '$29', duration: 'month', features: ['Monitoring app', 'Basic training', 'Email support'] },
    { title: 'Pro', price: '$59', duration: 'month', features: ['Everything in Basic', 'Advanced analytics', 'Phone support'] },
    { title: 'Enterprise', price: '$99', duration: 'month', features: ['Custom onboarding', 'On-site training', 'Dedicated manager'] },
  ];

  return (
    <section className="section">
      <div className="container">
        <h2>Service Packages</h2>
        <p>Compare plans and choose the right solution for your farm.</p>
        <div className="grid-3" style={{marginTop:16}}>
          {packs.map((p) => <PackageCard key={p.title} {...p} />)}
        </div>
      </div>
    </section>
  );
}
