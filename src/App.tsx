import "./components/layout/layout.css";
import HomePage from "./pages/home/HomePage";
import SiteHeader from "./components/layout/SiteHeader";
import SiteFooter from "./components/layout/SiteFooter";
function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <HomePage />
      </main>
      <SiteFooter />
    </>
  );
}

export default App;
