import { Link, Outlet, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import Search from "./pages/Search";
import CocktailInfo from "./pages/CocktailInfo";
import Favorites from "./pages/Favorites";
import Ingredient from "./pages/Ingredient";
import Browse from "./pages/Browse";

function Layout() {
  return (
    <div className="wrapper">
      <nav className="nav">
        <Link to="/" id="logo">TheCocktailDB</Link>
        <Link to="/search">SEARCH</Link>
        <Link to="/browse">BROWSE</Link>
        <Link to="/favorites">FAVORITES</Link>
      </nav>
      <Outlet />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Landing />} />
        <Route path="search" element={<Search />} />
        <Route path="browse" element={<Browse />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="ingredient/:name" element={<Ingredient />} />
        <Route path="cocktail/:id" element={<CocktailInfo />} />
      </Route>
    </Routes>
  );
}
