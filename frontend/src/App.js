import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "@/pages/Landing";
import Activation from "@/pages/Activation";
import Guide from "@/pages/Guide";
import Subscription from "@/pages/Subscription";
import { ContactPage, InfoPage, ThankYouPage } from "@/pages/InfoPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/indicator" element={<InfoPage page="indicator" />} />
          <Route path="/pro" element={<InfoPage page="pro" />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="/activation" element={<Activation />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/subscription" element={<Subscription />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/legal-notice" element={<InfoPage page="legal-notice" />} />
          <Route path="/terms" element={<InfoPage page="terms" />} />
          <Route path="/privacy" element={<InfoPage page="privacy" />} />
          <Route path="/risk-warning" element={<InfoPage page="risk-warning" />} />
          <Route path="/refund-policy" element={<InfoPage page="refund-policy" />} />
          <Route path="*" element={<main className="simple-page"><section><h1>Page introuvable</h1><p>Cette adresse ne correspond à aucune page t_fx.</p><a className="btn btn--primary" href="/">Revenir à l’accueil</a></section></main>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
