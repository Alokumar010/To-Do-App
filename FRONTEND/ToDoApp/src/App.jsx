import Footer from "./components/footer";
import Header from "./components/header";
import Home from "./components/home";

function App() {
  return (
    <div className="min-vh-100 bg-body-tertiary">
      <Header />
      <div className="container">
        <div className="row">
          <div className="col">
            <Home />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
