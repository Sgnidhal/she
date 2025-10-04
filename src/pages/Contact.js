import { useState } from 'react';
import axios from 'axios';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      // Replace with your backend endpoint when ready:
      // await axios.post('/api/contact', { name, email, message: msg });
      await new Promise((res) => setTimeout(res, 600)); // simulate
      setStatus('ok');
      setName(''); setEmail(''); setMsg('');
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section className="section">
      <div className="container" style={{maxWidth:700}}>
        <h2>Contact Us</h2>
        <form onSubmit={handleSubmit} style={{marginTop:16}}>
          <div style={{marginBottom:10}}>
            <input value={name} onChange={e => setName(e.target.value)} className="card" placeholder="Name" style={{width:'100%', padding:10}} required />
          </div>
          <div style={{marginBottom:10}}>
            <input value={email} onChange={e => setEmail(e.target.value)} className="card" placeholder="Email" style={{width:'100%', padding:10}} required />
          </div>
          <div style={{marginBottom:10}}>
            <textarea value={msg} onChange={e => setMsg(e.target.value)} className="card" placeholder="Message" style={{width:'100%', padding:10}} rows={6} required />
          </div>
          <div>
            <button className="btn" type="submit">{status === 'sending' ? 'Sending...' : 'Send Message'}</button>
          </div>
          {status === 'ok' && <div style={{marginTop:10, color:'green'}}>Message sent. We will contact you soon.</div>}
          {status === 'error' && <div style={{marginTop:10, color:'red'}}>Error sending message. Try again later.</div>}
        </form>
      </div>
    </section>
  );
}
