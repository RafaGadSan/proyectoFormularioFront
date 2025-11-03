import { Link } from "react-router-dom";
import { Box, Heading, Text, VStack, Button, HStack, useColorModeValue } from "@chakra-ui/react";

function DashboardPage() {
  const bg = useColorModeValue("white", "gray.900");
  const text = useColorModeValue("gray.900", "gray.100");
  const roles = JSON.parse(localStorage.getItem("roles") || "[]");
  const isAdmin = roles.includes("admin");
  const isUser = roles.includes("user");

  return (
    <Box maxW={["100%", "md"]} mx="auto" mt={[6, 16]} p={[3, 8]} borderWidth={1} borderRadius="lg" boxShadow="lg" bg={bg} color={text}>
      <VStack spacing={[3, 6]}>
        <Heading size={["md", "lg"]} color="teal.700" textAlign="center">Bienvenido, estás autenticado.</Heading>
        <Text textAlign="center">
          <strong>Roles:</strong> {roles.join(", ") || "Sin roles"}
        </Text>
        <HStack spacing={[2, 4]} flexWrap="wrap" justify="center">
          {isAdmin && (
            <>
              <Button as={Link} to="/products" colorScheme="teal" variant="outline">Productos (admin)</Button>
              <Button as={Link} to="/categories" colorScheme="teal" variant="outline">Categorías</Button>
            </>
          )}
          {isUser && !isAdmin && (
            <Button as={Link} to="/products" colorScheme="teal" variant="outline">Productos (user)</Button>
          )}
        </HStack>
        <Button as={Link} to="/logout" colorScheme="gray" w={["100%", "auto"]}>Cerrar sesión</Button>
      </VStack>
    </Box>
  );
}
export default DashboardPage;
