import { useContext, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Heading,
  Text,
  VStack,
  Alert,
  useColorModeValue,
} from "@chakra-ui/react";
import { AuthContext } from "../context/AuthContext";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const bg = useColorModeValue("white", "gray.900");
  const text = useColorModeValue("gray.900", "gray.100");
  const { login } = useContext(AuthContext);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await axios.post(
        "http://localhost:5048/api/account/login",
        { email, password }
      );
      const { token, roles } = response.data;
      localStorage.setItem("token", token);
      localStorage.setItem("roles", JSON.stringify(roles));
      login(token, roles);
      navigate("/dashboard");
    } catch {
      setError("Credenciales inválidas");
    }
  };

  return (
    <Box
      maxW={["100%", "sm"]}
      mx="auto"
      mt={[8, 16]}
      p={[3, 8]}
      borderWidth={1}
      borderRadius="lg"
      boxShadow="lg"
      bg={bg}
      color={text}
    >
      <VStack spacing={5} as="form" onSubmit={handleSubmit}>
        <Heading size="lg" color="teal.600">
          Iniciar sesión
        </Heading>

        {error && <Alert status="error">{error}</Alert>}

        <FormControl id="email" isRequired>
          <FormLabel>Email</FormLabel>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
          />
        </FormControl>

        <FormControl id="password" isRequired>
          <FormLabel>Contraseña</FormLabel>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••"
          />
        </FormControl>

        <Button type="submit" colorScheme="teal" width="full" mt={4}>
          Entrar
        </Button>

        <Text>
          ¿No tienes cuenta?{" "}
          <Link to="/register" style={{ color: "#319795", fontWeight: 500 }}>
            Regístrate aquí
          </Link>
        </Text>
      </VStack>
    </Box>
  );
}

export default LoginPage;
