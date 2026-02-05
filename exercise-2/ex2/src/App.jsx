import Header from "./component/Header";
import Main from "./component/Main";
import Footer from "./component/Footer";
function App() {
  return (
    <>
      <main className="block">
        <Header />
      </main>
      <main className="block">
        <Main />
      </main>
      <main className="block">
        <Footer />
      </main>
    </>
  );
}

export default App;
