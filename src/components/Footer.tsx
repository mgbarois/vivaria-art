import InstagramLink from './InstagramLink'
function Footer() {
  return (
    <footer
      id="footer"
      className="px-6 pt-8 pb-12 text-center text-[0.85rem] text-ink-soft"
    >
      {/* <div className="bookplate" aria-hidden="true">
        <span className="bookplate-logo" />
      </div> */}
      <InstagramLink />
      <p>
        © {new Date().getFullYear()} Vivaria Art &amp; Designs by Madeleine
        Barois
      </p>
    </footer>
  );
}

export default Footer;
