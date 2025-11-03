import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Spinner, Heading, useColorModeValue } from "@chakra-ui/react";
import { AuthContext } from "../context/AuthContext";

function LogoutPage() {
  const bg = useColorModeValue("white", "gray.800");
  const text = useColorModeValue("gray.900", "gray.100");
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    logout();
    setTimeout(() => navigate("/login"), 1200);
  }, [logout, navigate]);

  return (
    <Box
      maxW={["100%", "sm"]}
      mx="auto"
      mt={[8, 20]}
      p={[3, 8]}
      borderWidth={1}
      borderRadius="lg"
      boxShadow="lg"
      bg={bg}
      color={text}
      textAlign="center"
    >
      <Heading size={["sm", "md"]} mb={[2, 4]}>
        Cerrando sesión...
      </Heading>
      <Spinner color="teal.500" size="xl" thickness="4px" />
    </Box>
  );
}

export default LogoutPage;
