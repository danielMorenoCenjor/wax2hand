// Tiny state layer — router, cart, favourites, reservations, toasts

const W2HContext = React.createContext(null);
const useW2H = () => React.useContext(W2HContext);

function W2HProvider({ children }) {
  const [view, setView] = React.useState({ name: 'home', params: {} });
  const [cart, setCart] = React.useState([]);     // [{lotId, size, addons:[]}]
  const [favs, setFavs] = React.useState(() => new Set(['L01']));
  const [drawer, setDrawer] = React.useState(false);
  const [toast, setToast] = React.useState(null);

  // Scroll to top whenever the route changes
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view.name, view.params.id]);

  const navigate = React.useCallback((name, params = {}) => {
    setDrawer(false);
    setView({ name, params });
  }, []);

  const showToast = React.useCallback((msg) => {
    setToast(msg);
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => setToast(null), 2200);
  }, []);

  const toggleFav = React.useCallback((id) => {
    setFavs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); }
      else { next.add(id); }
      showToast(next.has(id) ? 'Guardado en favoritos' : 'Quitado de favoritos');
      return next;
    });
  }, [showToast]);

  const addToCart = React.useCallback((lotId, size, opts = {}) => {
    setCart((prev) => {
      // Prevent duplicates of the same lot (it's a 1-of-1)
      if (prev.find(x => x.lotId === lotId)) {
        showToast('Ya estaba reservada en tu cesta');
        return prev;
      }
      const item = { lotId, size, addons: opts.addons || [], reservedAt: Date.now() };
      return [...prev, item];
    });
    showToast('Reservada 24 h — abre tu cesta');
    setDrawer(true);
  }, [showToast]);

  const removeFromCart = React.useCallback((lotId) => {
    setCart((prev) => prev.filter(x => x.lotId !== lotId));
    showToast('Reserva liberada');
  }, [showToast]);

  const toggleAddon = React.useCallback((lotId, addon) => {
    setCart((prev) => prev.map(it => {
      if (it.lotId !== lotId) return it;
      const has = it.addons.includes(addon);
      return { ...it, addons: has ? it.addons.filter(a => a !== addon) : [...it.addons, addon] };
    }));
  }, []);

  const value = {
    view, navigate,
    cart, addToCart, removeFromCart, toggleAddon,
    favs, toggleFav,
    drawer, setDrawer,
    toast, showToast,
  };

  return <W2HContext.Provider value={value}>{children}</W2HContext.Provider>;
}

// Look up a jacket by id from the global catalogue
function getJacket(id) { return JACKETS.find(j => j.id === id); }

// Add-on services (paid in atelier, not in Vinted)
const ATELIER_ADDONS = [
  { id: 'wax',    label: 'Re-encerado adicional (gratis con WAX26)', price: 0,  free: true },
  { id: 'init',   label: 'Bordado de iniciales en cuello',           price: 9 },
  { id: 'kraft',  label: 'Embalaje en papel kraft + nota manuscrita',price: 4 },
  { id: 'patch',  label: 'Reparación de bolsillo / costura',         price: 12 },
];

Object.assign(window, { W2HContext, W2HProvider, useW2H, getJacket, ATELIER_ADDONS });
