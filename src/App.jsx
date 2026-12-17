import Header from "./components/Header";
import Hero from "./components/Hero";
import Sobre from "./components/Sobre";
import Servicos from "./components/Servicos";
import Imoveis from "./components/Imoveis";
import Captacao from "./components/Captacao";
import Regioes from "./components/Regioes";
import Contato from "./components/Contato";
import Footer from "./components/Footer";
import CTA from "./components/CTA";
function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Sobre />
        <Servicos />
        <Captacao />
        <Imoveis />
        <Regioes />
        <CTA />
        <Contato />
        <Footer />
      </main>
    </>
  );
}

export default App;

 