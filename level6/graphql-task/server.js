const express = require("express");
const { ApolloServer } = require("apollo-server-express");
require("dotenv").config();

const connectDB = require("./config/db");
const typeDefs = require("./schema/typeDefs");
const resolvers = require("./schema/resolvers");
const auth = require("./middleware/auth");

const app = express();

async function startServer() {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => {
      const user = auth(req);
      return { user };
    }
  });

  await server.start();
  server.applyMiddleware({ app });

  connectDB();

  app.listen(process.env.PORT, () => {
    console.log(`Server running at http://localhost:${process.env.PORT}/graphql`);
  });
}

startServer();