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
  Select,
  Text,
  Alert,
  VStack,
  HStack,
  useColorModeValue,
} from "@chakra-ui/react";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    categoryId: "",
  });
  const [editId, setEditId] = useState(null);
  const [editProduct, setEditProduct] = useState({
    name: "",
    price: "",
    categoryId: "",
  });
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");
  const roles = JSON.parse(localStorage.getItem("roles") || "[]");
  const isAdmin = roles.includes("admin");
  const [search, setSearch] = useState("");
  const [filterCategoryId, setFilterCategoryId] = useState("");
  const bg = useColorModeValue("white", "gray.800");
  const text = useColorModeValue("gray.900", "gray.100");
  useEffect(() => {
    axios
      .get("http://localhost:5048/api/product", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setProducts(res.data))
      .catch(() => setError("No se pudieron cargar los productos"));

    axios
      .get("http://localhost:5048/api/category", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setCategories(res.data))
      .catch(() => {});
  }, [token]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5048/api/product",
        {
          name: newProduct.name,
          price: parseFloat(newProduct.price),
          categoryId: parseInt(newProduct.categoryId),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setProducts([...products, res.data]);
      setNewProduct({ name: "", price: "", categoryId: "" });
      setError("");
    } catch {
      setError("No se pudo crear el producto");
    }
  };

  const handleEdit = (p) => {
    setEditId(p.id);
    setEditProduct({ name: p.name, price: p.price, categoryId: p.categoryId });
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5048/api/product/${editId}`,
        {
          id: editId,
          name: editProduct.name,
          price: parseFloat(editProduct.price),
          categoryId: parseInt(editProduct.categoryId),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const res = await axios.get("http://localhost:5048/api/product", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data);
      setEditId(null);
      setEditProduct({ name: "", price: "", categoryId: "" });
      setError("");
    } catch {
      setError("No se pudo editar el producto");
    }
  };

  const handleEditCancel = () => {
    setEditId(null);
    setEditProduct({ name: "", price: "", categoryId: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que quieres borrar este producto?")) return;
    try {
      await axios.delete(`http://localhost:5048/api/product/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(products.filter((p) => p.id !== id));
      setError("");
    } catch {
      setError("No se pudo borrar el producto");
    }
  };

  const filteredProducts = products.filter((p) => {
    const matchesName = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filterCategoryId
      ? p.categoryId === parseInt(filterCategoryId)
      : true;
    return matchesName && matchesCategory;
  });

  return (
    <Box
      maxW={["100%", "md", "4xl"]}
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
        Gestión de Productos
      </Heading>

      {error && (
        <Alert status="error" mb={4}>
          {error}
        </Alert>
      )}

      <HStack mb={4} spacing={[1, 4]} flexWrap="wrap">
        <FormControl flex="1">
          <FormLabel>Buscar producto</FormLabel>
          <Input
            placeholder="Nombre..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </FormControl>
        <FormControl flex="1">
          <FormLabel>Filtrar categoría</FormLabel>
          <Select
            value={filterCategoryId}
            onChange={(e) => setFilterCategoryId(e.target.value)}
            placeholder="Todas las categorías"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </Select>
        </FormControl>
      </HStack>

      {/* Solo admin puede crear */}
      {isAdmin && (
        <Box as="form" onSubmit={handleCreate} mb={6}>
          <VStack spacing={[2, 3]}>
            <FormControl isRequired>
              <FormLabel>Nombre</FormLabel>
              <Input
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, name: e.target.value })
                }
                placeholder="Nombre producto"
              />
            </FormControl>
            <FormControl isRequired>
              <FormLabel>Precio</FormLabel>
              <Input
                type="number"
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, price: e.target.value })
                }
                placeholder="Precio"
              />
            </FormControl>
            <FormControl isRequired>
              <FormLabel>Categoría</FormLabel>
              <Select
                value={newProduct.categoryId}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, categoryId: e.target.value })
                }
                placeholder="Selecciona categoría"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </Select>
            </FormControl>
            <Button colorScheme="teal" type="submit" width="full" mt={2}>
              Crear producto
            </Button>
          </VStack>
        </Box>
      )}

      {/* Tabla de productos */}
      <Box overflowX="auto">
        <Table variant="striped" colorScheme="gray" size="md" minW="500px">
          <Thead>
            <Tr>
              <Th>Nombre</Th>
              <Th>Precio</Th>
              <Th>Categoría</Th>
              {isAdmin && <Th>Acciones</Th>}
            </Tr>
          </Thead>
          <Tbody>
            {filteredProducts.map((p) => (
              <Tr key={p.id}>
                <Td>
                  {editId === p.id ? (
                    <Input
                      value={editProduct.name}
                      onChange={(e) =>
                        setEditProduct({ ...editProduct, name: e.target.value })
                      }
                    />
                  ) : (
                    p.name
                  )}
                </Td>
                <Td>
                  {editId === p.id ? (
                    <Input
                      type="number"
                      value={editProduct.price}
                      onChange={(e) =>
                        setEditProduct({
                          ...editProduct,
                          price: e.target.value,
                        })
                      }
                    />
                  ) : (
                    p.price
                  )}
                </Td>
                <Td>
                  {editId === p.id ? (
                    <Select
                      value={editProduct.categoryId}
                      onChange={(e) =>
                        setEditProduct({
                          ...editProduct,
                          categoryId: e.target.value,
                        })
                      }
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </Select>
                  ) : (
                    categories.find((cat) => cat.id === p.categoryId)?.name ||
                    ""
                  )}
                </Td>
                {isAdmin && (
                  <Td>
                    {editId === p.id ? (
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
                          onClick={() => handleEdit(p)}
                        >
                          Editar
                        </Button>
                        <Button
                          colorScheme="red"
                          size="sm"
                          onClick={() => handleDelete(p.id)}
                        >
                          Borrar
                        </Button>
                      </HStack>
                    )}
                  </Td>
                )}
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>
      <Text color="gray.500" mt={[2, 4]} fontSize={["sm", "md"]}>
        Total productos: {filteredProducts.length}
      </Text>
    </Box>
  );
}

export default ProductsPage;
