function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-brand">TerraBar</p>
        <p className="footer-tag">Real ingredients. Real energy.</p>
        <p className="footer-copy">© {new Date().getFullYear()} TerraBar. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
