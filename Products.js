import React from "react";

export default function ProductsApp({ products = [] }) {
  return React.createElement(
    "div",
    null,
    React.createElement("h1", null, "SSR Products"),
    React.createElement(
      "ul",
      null,
      products.map((p) =>
        React.createElement("li", { key: p.id }, p.title)
      )
    )
  );
}