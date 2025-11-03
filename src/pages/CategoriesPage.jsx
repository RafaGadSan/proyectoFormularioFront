import { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Heading,
  FormControl,
  FormLabel,
  Input,
  Button,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Text,
  Alert,
  VStack,
  HStack,
  useColorModeValue,
} from "@chakra-ui/react";

function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [editCategoryId, setEditCategoryId] = useState(null);
  const [editCategoryName, setEditCategoryName] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const token = localStorage.getItem("token");
  const roles = JSON.parse(localStorage.getItem("roles") || "[]");
  const isAdmin = roles.includes("admin");
  const bg = useColorModeValue("white", "gray.800");
  const text = useColorModeValue("gray.900", "gray.100");
  useEffect(() => {
    axios
      .get("http://localhost:5048/api/category", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setCategories(res.data))
      .catch(() => setError("No se pudieron cargar las categorías"));
  }, [token]);

  // Solo deja ver la gestión si es admin
  if (!isAdmin) {
    return (
      <Box
        maxW={["100%", "md"]}
        mx="auto"
        mt={[6, 16]}
        p={[3, 8]}
        borderWidth={1}
        borderRadius="lg"
        boxShadow="lg"
        bg={bg}
        color={text}
      >
        <Heading size={["md", "lg"]} mb={4}>
          Acceso denegado
        </Heading>
        <Text textAlign="center">
          Solo los administradores pueden gestionar las categorías.
        </Text>
      </Box>
    );
  }

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5048/api/category",
        { name: newCategory },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCategories([...categories, res.data]);
      setNewCategory("");
      setError("");
    } catch {
      setError("No se pudo crear la categoría");
    }
  };

  const handleEdit = (cat) => {
    setEditCategoryId(cat.id);
    setEditCategoryName(cat.name);
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5048/api/category/${editCategoryId}`,
        { id: editCategoryId, name: editCategoryName },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCategories(
        categories.map((c) =>
          c.id === editCategoryId ? { ...c, name: editCategoryName } : c
        )
      );
      setEditCategoryId(null);
      setEditCategoryName("");
      setError("");
    } catch {
      setError("No se pudo editar la categoría");
    }
  };

  const handleEditCancel = () => {
    setEditCategoryId(null);
    setEditCategoryName("");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que quieres borrar esta categoría?")) return;
    try {
      await axios.delete(`http://localhost:5048/api/category/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategories(categories.filter((c) => c.id !== id));
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "No se pudo borrar la categoría (¿tiene productos asignados?)"
      );
    }
  };

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

  if (!isAdmin) {
    return (
      <Box
        maxW={["100%", "md"]}
        mx="auto"
        mt={[6, 16]}
        p={[3, 8]}
        borderWidth={1}
        borderRadius="lg"
        boxShadow="lg"
        bg={bg}
        color={text}
      >
        <Heading size={["md", "lg"]} mb={4}>
          Acceso denegado
        </Heading>
        <Text textAlign="center">
          Solo los administradores pueden gestionar las categorías.
        </Text>
      </Box>
    );
  }
  return (
    <Box
      maxW={["100%", "md", "3xl"]}
      mx="auto"
      mt={[4, 12]}
      p={[2, 6]}
      borderWidth={1}
      borderRadius="lg"
      boxShadow="lg"
      bg={bg}
      color={text}
    >
      <Heading size="lg" mb={4} color="teal.700">
        Gestión de Categorías
      </Heading>

      {error && (
        <Alert status="error" mb={4}>
          {error}
        </Alert>
      )}

      <HStack mb={4} spacing={4}>
        <FormControl flex="1">
          <FormLabel>Buscar categoría</FormLabel>
          <Input
            placeholder="Buscar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </FormControl>
      </HStack>

      {/* Crear categoría sólo admin */}
      <Box as="form" onSubmit={handleCreate} mb={6}>
        <VStack spacing={3} align="flex-start">
          <FormControl isRequired>
            <FormLabel>Nombre categoría</FormLabel>
            <Input
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="Nueva categoría"
            />
          </FormControl>
          <Button colorScheme="teal" type="submit" mt={2}>
            Crear categoría
          </Button>
        </VStack>
      </Box>

      {/* Tabla */}
      <Box overflowX="auto">
        <Table variant="striped" colorScheme="gray" size="md" minW="400px">
          <Thead>
            <Tr>
              <Th>Nombre</Th>
              <Th>Acciones</Th>
            </Tr>
          </Thead>
          <Tbody>
            {filteredCategories.map((cat) => (
              <Tr key={cat.id}>
                <Td>
                  {editCategoryId === cat.id ? (
                    <Input
                      value={editCategoryName}
                      onChange={(e) => setEditCategoryName(e.target.value)}
                      size="sm"
                    />
                  ) : (
                    cat.name
                  )}
                </Td>
                <Td>
                  {editCategoryId === cat.id ? (
                    <>
                      <Button
                        colorScheme="teal"
                        size="sm"
                        mr={2}
                        onClick={handleEditSave}
                      >
                        Guardar
                      </Button>
                      <Button
                        colorScheme="gray"
                        size="sm"
                        onClick={handleEditCancel}
                      >
                        Cancelar
                      </Button>
                    </>
                  ) : (
                    <HStack>
                      <Button
                        colorScheme="teal"
                        size="sm"
                        onClick={() => handleEdit(cat)}
                      >
                        Editar
                      </Button>
                      <Button
                        colorScheme="red"
                        size="sm"
                        onClick={() => handleDelete(cat.id)}
                      >
                        Borrar
                      </Button>
                    </HStack>
                  )}
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>
      <Text color="gray.500" mt={[2, 4]} fontSize={["sm", "md"]}>
        Total categorías: {filteredCategories.length}
      </Text>
    </Box>
  );
}

export default CategoriesPage;
