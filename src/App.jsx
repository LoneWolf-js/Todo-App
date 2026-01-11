import { Routes, Route, Navigate } from "react-router-dom";

import { CitiesProvider } from "./Contexts/CitiesContext";
import { AuthProvider } from "./Contexts/FakeAuthContext";
import ProtectedRoute from "./pages/ProtectedRoute";

import CityList from "./components/CityList";
import City from "./components/City";
import Form from "./components/Form";
import CountriesList from "./components/CountriesList";

import HomePage from "./pages/HomePage";
import Product from "./pages/Product";
import Pricing from "./pages/Pricing";
import PageNotFound from "./pages/PageNotFound";
import AppLayout from "./pages/AppLayout";
import Login from "./pages/Login";

// const HomePage = lazy(() => {
//   import("./pages/HomePage");
// });
// const Product = lazy(() => {
//   import("./pages/Product");
// });
// const Pricing = lazy(() => {
//   import("./pages/Pricing");
// });
// const Login = lazy(() => {
//   import("./pages/Login");
// });
// const PageNotFound = lazy(() => {
//   import("./pages/PageNotFound");
// });
// const AppLayout = lazy(() => {
//   import("./pages/AppLayout");
// });

// dist/index.html                   0.48 kB │ gzip:   0.32 kB
// dist/assets/bg-f6f92717.jpg     344.58 kB
// dist/assets/index-faf7c051.css   31.46 kB │ gzip:   5.25 kB
// dist/assets/index-4361523d.js   522.86 kB │ gzip: 152.40 kB
function App() {
  return (
    <AuthProvider>
      <CitiesProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="product" element={<Product />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/applayout"
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate replace to="cities" />} />

            <Route path="cities" element={<CityList />} />
            <Route path="cities/:id" element={<City />} />
            <Route path="country" element={<CountriesList />} />
            <Route path="form" element={<Form />} />
          </Route>
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </CitiesProvider>
    </AuthProvider>
  );
}

export default App;
