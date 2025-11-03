import {
  useColorMode,
  useColorModeValue,
  Button,
  Flex,
  HStack,
  IconButton,
  Box,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  useDisclosure,
  VStack,
  Spacer
} from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";
import { HamburgerIcon, CloseIcon } from "@chakra-ui/icons";

function Navbar() {
  const roles = JSON.parse(localStorage.getItem("roles") || "[]");
  const isAdmin = roles.includes("admin");
  const isUser = roles.includes("user");
  const { colorMode, toggleColorMode } = useColorMode();
  const bgColor = useColorModeValue("teal.400", "teal.700");
  const linkColor = useColorModeValue("white", "gray.100");
  const borderColor = useColorModeValue("teal.300", "teal.600");
  const navigate = useNavigate();
  const isLogged = !!localStorage.getItem("token");
  const { logout } = useContext(AuthContext);

  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleLogout = () => {
    logout();
    navigate("/login");
    onClose();
  };

  // Links según rol
  const navLinks = [
    ...(isAdmin
      ? [
          { to: "/products", label: "Productos" },
          { to: "/categories", label: "Categorías" },
          { to: "/dashboard", label: "Dashboard" }
        ]
      : isUser
      ? [
          { to: "/products", label: "Productos" },
          { to: "/dashboard", label: "Dashboard" }
        ]
      : [])
  ];

  return (
    <Flex
      as="nav"
      bg={bgColor}
      color={linkColor}
      px={4}
      py={3}
      align="center"
      boxShadow="md"
      borderBottomWidth={2}
      borderBottomColor={borderColor}
      minH={16}
    >
      <Box fontWeight="bold" fontSize="lg" mr={3}>
        Mi Proyecto
      </Box>

      {/* Menú grande */}
      <HStack
        spacing={4}
        display={{ base: "none", md: "flex" }}
        flex="1"
        ml={3}
      >
        {navLinks.map((l) => (
          <Button
            key={l.to}
            as={Link}
            to={l.to}
            variant="ghost"
            color={linkColor}
            fontWeight={500}
            size="sm"
          >
            {l.label}
          </Button>
        ))}
      </HStack>

      <Spacer />

      {/* Icono hamburguesa en móvil */}
      <IconButton
        aria-label="Abrir menú"
        icon={<HamburgerIcon />}
        display={{ md: "none" }}
        onClick={onOpen}
        size="md"
        color={linkColor}
        bg="transparent"
        _hover={{ bg: "teal.500" }}
        mr={2}
      />

      {/* Acciones modo grande */}
      <HStack display={{ base: "none", md: "flex" }}>
        <Button
          onClick={toggleColorMode}
          colorScheme="gray"
          variant="outline"
          size="sm"
          mr={1}
        >
          {colorMode === "light" ? "🌙" : "☀️"}
        </Button>
        {isLogged && (
          <Button
            onClick={handleLogout}
            colorScheme="red"
            size="sm"
            fontWeight={500}
            variant="solid"
          >
            Logout
          </Button>
        )}
      </HStack>

      {/* Drawer para móvil */}
      <Drawer placement="top" onClose={onClose} isOpen={isOpen}>
        <DrawerOverlay />
        <DrawerContent bg={bgColor} color={linkColor}>
          <DrawerHeader>
            <Flex align="center" justify="space-between">
              <Box fontWeight="bold" fontSize="lg">
                Mi Proyecto
              </Box>
              <IconButton
                icon={<CloseIcon />}
                aria-label="Cerrar menú"
                onClick={onClose}
                bg="transparent"
                size="md"
              />
            </Flex>
          </DrawerHeader>
          <DrawerBody>
            <VStack align="stretch" spacing={4}>
              {navLinks.map((l) => (
                <Button
                  key={l.to}
                  as={Link}
                  to={l.to}
                  onClick={onClose}
                  fontWeight={500}
                  size="md"
                  variant="ghost"
                  color={linkColor}
                  w="100%"
                >
                  {l.label}
                </Button>
              ))}
              <Button
                onClick={toggleColorMode}
                colorScheme="gray"
                variant="outline"
                w="100%"
                size="md"
              >
                {colorMode === "light" ? "🌙 Modo Oscuro" : "☀️ Modo Claro"}
              </Button>
              {isLogged && (
                <Button
                  onClick={handleLogout}
                  colorScheme="red"
                  size="md"
                  fontWeight={500}
                  variant="solid"
                  w="100%"
                >
                  Logout
                </Button>
              )}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Flex>
  );
}

export default Navbar;
