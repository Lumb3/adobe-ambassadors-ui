import "./components/layout/layout.css";
import HomePage from "./pages/home/HomePage";
import SiteHeader from "./components/layout/SiteHeader";
import SiteFooter from "./components/layout/SiteFooter";
function App() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <HomePage />
      </main>
      <SiteFooter />
    </>
  );
}

export default App;
