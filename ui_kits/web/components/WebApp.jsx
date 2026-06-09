/* ui_kits/web/components/WebApp.jsx — assembles the full marketing page */

function WebApp() {
  const scrollTo = (sel) => {
    const el = document.querySelector(sel);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <ThemeProvider>
      <Nav onNav={scrollTo} />
      <Hero onNav={scrollTo} />
      <Phases />
      {/* body-section anchor: the real site mounts the interactive BodyMap explorer here.
          It's a large standalone canvas component; represented as an anchor placeholder in this kit. */}
      <div className="body-section" />
      <WaitlistSection />
      <Footer />
    </ThemeProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<WebApp />);
