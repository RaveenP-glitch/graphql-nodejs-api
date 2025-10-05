import express from 'express';
import { createHandler } from "graphql-http/lib/use/express";
import { ruruHTML } from "ruru/server";
import { schema } from './src/graphql/index.js';

import { createSchema, createYoga } from 'graphql-yoga';

const app = express();

// app.all('/graphql', createHandler({ schema }));

const yoga = createYoga({
  schema,
});

app.all('/graphql', yoga);

app.get("/", (req, res) => {
  res.type('html');
  res.end(ruruHTML({
    endpoint: "/graphql"
  }));
});

app.listen(4000, () => {
  console.log("API running on: http://localhost:4000");
});