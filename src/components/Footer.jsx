export default function Footer({ showEng }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-brand">
          Nova<span>Store</span>
        </p>
        <p className="footer-note">Product Management System - React SPA with Cart and Routing</p>
        {showEng ? <p className="footer-eng">ENG Mahmoud Negm</p> : null}
        <p className="footer-credit">Designed by Mahmoud Negm</p>
      </div>
    </footer>
  )
}
