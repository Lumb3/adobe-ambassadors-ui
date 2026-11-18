import "./components/layout/layout.css";
import HomePage from "./pages/home/HomePage";
import AboutUsPage from "./pages/about-us/AboutUsPage";
import SiteHeader from "./components/layout/SiteHeader";
import SiteFooter from "./components/layout/SiteFooter";
function App() {
  const isAboutPage = window.location.pathname.replace(/\/$/, '') === '/about';

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        {isAboutPage ? <AboutUsPage /> : <HomePage />}
      </main>
      <SiteFooter />
    </>
  );
}

export default App;
