import {
  Header, Hero, WhyDietsFail, Method, Showcase, WhatsInside,
  AboutFounder, Pricing, FinalAsk, Footer, CookieBanner,
} from './components/Sections';
import CursorGlow from './components/CursorGlow';

export default function App() {
  return (
    <>
      <CursorGlow />
      <Header />
      <main>
        <Hero />
        <Showcase />
        <WhyDietsFail />
        <Method />
        <WhatsInside />
        <AboutFounder />
        <Pricing />
        <FinalAsk />
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}
