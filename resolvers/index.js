const categories = require('../data/categories.json');
const products = require('../data/products.json');

const resolvers = {
  Query: {
    categorias: () => categories,
    categoria: (_, { id }) => categories.find(c => c.id === id) || null,
    productos: () => products,
    producto: (_, { id }) => products.find(p => p.id === id) || null,
    productosPorCategoria: (_, { categoriaId }) =>
      products.filter(p => p.categoriaId === categoriaId),
    productosPorRangoPrecio: (_, { min, max }) =>
      products.filter(p => p.precio >= min && p.precio <= max),
    buscarProductos: (_, { query }) => {
      const lower = query.toLowerCase();
      return products.filter(p =>
        p.nombre.toLowerCase().includes(lower) ||
        p.marca?.toLowerCase().includes(lower) ||
        p.descripcion?.toLowerCase().includes(lower)
      );
    },
  },
  Product: {
    categoria: (parent) => categories.find(c => c.id === parent.categoriaId),
  },
  Category: {
    productos: (parent) => products.filter(p => p.categoriaId === parent.id),
  },
};

module.exports = resolvers;
