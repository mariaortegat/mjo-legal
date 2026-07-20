/* MJO Legal — marketing site · app assembly */
function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ProofBar />
        <PainPoints />
        <Services />
        <Process />
        <Testimonials />
        <About />
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
