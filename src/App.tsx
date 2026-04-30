import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import PlaceholderPage from "./pages/PlaceholderPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="menu" element={<PlaceholderPage title="Our Menu" />} />
          <Route path="combos" element={<PlaceholderPage title="Combos & Deals" />} />
          <Route path="catering" element={<PlaceholderPage title="Catering" />} />
          <Route path="rewards" element={<PlaceholderPage title="Rewards" />} />
          <Route path="locations" element={<PlaceholderPage title="Locations" />} />
          <Route path="about" element={<PlaceholderPage title="About Us" />} />
          <Route path="contact" element={<PlaceholderPage title="Contact Us" />} />
          <Route path="faq" element={<PlaceholderPage title="FAQ" />} />
          <Route path="order" element={<PlaceholderPage title="Order Now" />} />
          <Route path="*" element={<PlaceholderPage title="404 - Not Found" />} />
        </Route>
      </Routes>
    </Router>
  );
}
