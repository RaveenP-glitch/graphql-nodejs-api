var express = require('express');
var { createHandler } = require("graphql-http/lib/use/express");
var { ruruHTML } = require("ruru/server");

const app = express();

var { graphql, buildSchema } = require("graphql")
 
var schema = buildSchema(`
  type Query {
    hello: String,
    age: Int
  }
`)
 
var rootValue = { hello: () => "Hello world!", age: () => 20 }
 
var source = "{ hello, age }"

app.all('/graphql', createHandler({ schema, rootValue}));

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