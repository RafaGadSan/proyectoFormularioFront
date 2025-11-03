import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Box, Container, useColorModeValue } from "@chakra-ui/react";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProductsPage from "./pages/ProductsPage";
import CategoriesPage from "./pages/CategoriesPage";
import DashboardPage from "./pages/DashboardPage";
import LogoutPage from "./pages/LogoutPage";
import PrivateRoute from "./components/PrivateRoute";
import Navbar from "./components/Navbar";
import { AuthContext } from "./context/AuthContext";
import { useContext } from "react";

function App() {
  const bg = useColorModeValue("gray.50", "#213a4fff");
  const { isLogged } = useContext(AuthContext); 
  return (
    <Box minH="100vh" bg={bg}>
      <Container
        maxW={["100%", "container.sm", "container.lg"]}
        px={[2, 4, 8]}
        py={[2, 4, 8]}
      >
        {isLogged && <Navbar />}
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/products"
            element={
              <PrivateRoute>
                <ProductsPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/categories"
            element={
              <PrivateRoute>
                <CategoriesPage />
              </PrivateRoute>
            }
          />
          <Route path="/logout" element={<LogoutPage />} />
        </Routes>
      </Container>
    </Box>
  );
}

export default App;
