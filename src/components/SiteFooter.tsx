export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-disclosure">
          Paul McCoy is a licensed real estate professional affiliated with Fathom Realty. All
          brokerage services are provided through Fathom Realty.
        </p>
        <p>© {new Date().getFullYear()} Denver Realtor Insights. All rights reserved.</p>
      </div>
    </footer>
  );
}
