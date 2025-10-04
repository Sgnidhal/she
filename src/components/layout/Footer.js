export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div>© {new Date().getFullYear()} She Frame — All rights reserved.</div>
        <div style={{fontSize:12, marginTop:6}}>Built with ❤️ to support sustainable agriculture</div>
      </div>
    </footer>
  );
}
