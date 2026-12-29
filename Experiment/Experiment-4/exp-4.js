const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const app = express();
const PORT = Number(process.env.PORT) || 3004;

// Define GraphQL schema
const schema = buildSchema(`
    type Query {
        message: String
    }
`);

// Define resolver
const root = {
    message: () => {
        return "Hello Students! Welcome to GraphQL API";
    }
};

// Create GraphQL Endpoint
app.use(
    "/graphql",
    graphqlHTTP({
        schema: schema,
        rootValue: root,
        graphiql: true
    })
);

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}/graphql`);
});