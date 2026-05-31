export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-logo gradient-text">Samia Haque</div>
        <p style={{ marginBottom:8 }}>AI & Automation Specialist · Python Developer · Generative AI Engineer</p>
        <p style={{ fontSize:13 }}>© {year} Samia Haque. All rights reserved. Built with ❤️ & AI.</p>
      </div>
    </footer>
  );
}
