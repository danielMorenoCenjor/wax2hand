// Main app: provider + router + chrome

function Shell() {
  const { view } = useW2H();
  let Content;
  switch (view.name) {
    case 'home':     Content = <Home />; break;
    case 'listing':  Content = <Listing />; break;
    case 'product':  Content = <Product />; break;
    case 'checkout': Content = <Checkout />; break;
    case 'handoff':  Content = <Handoff />; break;
    case 'atelier':  Content = <Atelier />; break;
    case 'journal':  Content = <Journal />; break;
    default:         Content = <Home />;
  }
  return (
    <div className="stage">
      <Header />
      <main key={view.name + ':' + (view.params.id || view.params.category || '')}>
        {Content}
      </main>
      <Footer />
      <CartDrawer />
      <ToastHost />
    </div>
  );
}

function App() {
  return (
    <W2HProvider>
      <Shell />
    </W2HProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
