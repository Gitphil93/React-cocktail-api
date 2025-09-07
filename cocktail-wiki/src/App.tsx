import { Link, Outlet, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import Search from "./pages/Search";
import CocktailInfo from "./pages/CocktailInfo";
import Favorites from "./pages/Favorites";
import Ingredient from "./pages/Ingredient";
import Browse from "./pages/Browse";

function Layout() {
  return (
    <div>
      <nav className="nav">
        <Link to="/">Random</Link>
        <Link to="/search">Search</Link>
        <Link to="/browse">Browse</Link>
        <Link to="/favorites">Favorites</Link>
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
