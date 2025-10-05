import { createSchema } from 'graphql-yoga';

export const schema = createSchema({
  typeDefs: `
    type Query {
      hello: String
    }

    type User {
        id: Int,
        name: String,
    }
  `,
  resolvers: {
    Query: {
      hello: () => "Hello World"
    }
  }
});
