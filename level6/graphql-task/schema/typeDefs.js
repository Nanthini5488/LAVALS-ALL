const { gql } = require("apollo-server-express");

module.exports = gql`
  type User {
    id: ID!
    name: String
    email: String
  }

  type Product {
    id: ID!
    name: String
    price: Int
    user: User
  }

  type Query {
    getProducts: [Product]
  }

  type Mutation {
    register(name: String, email: String, password: String): String
    login(email: String, password: String): String
    addProduct(name: String, price: Int): Product
  }
`;