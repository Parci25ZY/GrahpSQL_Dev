const { gql } = require('graphql-tag');

const typeDefs = gql`
  type Category {
    id: ID!
    nombre: String!
    descripcion: String
    icono: String
    productos: [Product!]!
  }

  type Product {
    id: ID!
    nombre: String!
    descripcion: String
    precio: Float!
    stock: Int!
    marca: String
    imagen: String
    categoria: Category!
  }

  type Query {
    categorias: [Category!]!
    categoria(id: ID!): Category
    productos: [Product!]!
    producto(id: ID!): Product
    productosPorCategoria(categoriaId: ID!): [Product!]!
    productosPorRangoPrecio(min: Float, max: Float): [Product!]!
    buscarProductos(query: String!): [Product!]!
  }
`;

module.exports = typeDefs;
