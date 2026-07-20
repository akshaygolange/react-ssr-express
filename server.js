import express from "express";
import React from "react";
import ReactDOMServer from "react-dom/server";
import ProductsApp from "./Products.js";

const app = express();
const port = 3000;

app.get("/products", async (req, res) => {
  try {
    const response = await fetch("https://dummyjson.com/products?limit=10");
    const data = await response.json();
    const products = data.products ?? [];

    const appHTML = ReactDOMServer.renderToString(
      React.createElement(ProductsApp, { products })
    );

    const html = `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>SSR Demo</title>
        </head>
        <body>
          <div id="root">${appHTML}</div>
        </body>
      </html>
    `;

    res.send(html);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error loading products");
  }
});

app.listen(port, () => {
  console.log(`SSR server running on http://localhost:${port}/products`);
});