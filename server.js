var express = require('express');
var { createHandler } = require("graphql-http/lib/use/express");
var { ruruHTML } = require("ruru/server");
var { graphql, buildSchema, GraphQLSchema, GraphQLObjectType, GraphQLString, GraphQLInt } = require("graphql");

const app = express();

 
// var schema = buildSchema(`
//   type Query {
//     hello (name: String!): String,
//     age: Int,
//     weight: Float!,
//     isOver18: Boolean,
//     hobbies: [String!]!

//     user: User

//     post: Post
//   }

//   type User {
//     id: Int,
//     name: String!,
//   }

//   type Post {
//     id: Int,
//     name: String!,
//   }
// `);

const User = new GraphQLObjectType({
  name: "User",
  fields: {
    id: { type: GraphQLInt },
    name: { 
      type: GraphQLString,
      resolve: (obj) => {
        const name = obj.name.trim().toUpperCase();
        if(obj.isAdmin) {
          return `${name} (Admin) with ID ${obj.id}`;
        }
        return name;
      },
    },
  },
});


const schema = new GraphQLSchema({
  query: new GraphQLObjectType({
    name: "Query",
    fields: {
      hello: { 
        type: GraphQLString, 
        resolve: () => "Hello World",
      },

    user: {
      type: User,
      resolve: () => {
        return {
          id: 1,
          name: "John Doe",
          isAdmin: true,
        };
      },
    },
  },
  }),
});
 
// var rootValue = { 
//   hello: ({ name }) => "Hello "  + name, 
//   age: () => 20, 
//   weight: () => 70.5,
//   isOver18: () => true,

//   hobbies: () => {
//     return ["reading", "writing", "coding"];
//   },

//   user: () => {
//     return {
//       id: 1,
//       name: "John Doe"
//     };
//   }

//   post: () => {
//     return {
//       id: 1,
//       name: "Post 1"
//     };
//   }
// };
 
var source = "{ hello, age }"

app.all('/graphql', createHandler({ schema }));

app.get("/", (req, res) => {
  res.type('html');
  res.end(ruruHTML({
    endpoint: "/graphql",
    schema,
    rootValue,
    source,
  }));
});

app.listen(4000, () => {
  console.log("API running on: http://localhost:4000");
});