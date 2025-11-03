import { useState } from "react";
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
} from "@chakra-ui/react";

function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post("http://localhost:5048/api/account/register", {
        email,
        password
      });
      setSuccess("Usuario registrado correctamente. Puedes iniciar sesión.");
      setTimeout(() => navigate("/login"), 1500);
    } catch {
      setError("No se pudo registrar el usuario");
    }
  };

  return (
    <Box maxW="sm" mx="auto" mt={16} p={8} borderWidth={1} borderRadius="lg" boxShadow="lg" bg="white">
      <VStack spacing={5} as="form" onSubmit={handleSubmit}>
        <Heading size="lg" color="teal.600">Registro</Heading>

        {success && (
          <Alert status="success">
            {success}
          </Alert>
        )}

        {error && (
          <Alert status="error">
            {error}
          </Alert>
        )}

        <FormControl id="email" isRequired>
          <FormLabel>Email</FormLabel>
          <Input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="tu@email.com"
          />
        </FormControl>

        <FormControl id="password" isRequired>
          <FormLabel>Contraseña</FormLabel>
          <Input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••"
          />
        </FormControl>

        <Button type="submit" colorScheme="teal" width="full" mt={4}>
          Registrarse
        </Button>

        <Text>
          ¿Ya tienes cuenta?{" "}
          <Link to="/login" style={{ color: "#319795", fontWeight: 500 }}>
            Inicia sesión
          </Link>
        </Text>
      </VStack>
    </Box>
  );
}

export default RegisterPage;
