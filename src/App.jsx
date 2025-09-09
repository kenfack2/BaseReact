import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { CheckBox } from "../components/forms/CheckBox.jsx";
import { ProductRow } from "../components/Products/ProductRow.jsx";
import { ProductCategoryRow } from "../components/Products/ProductCategoryRow.jsx";

const PRODUCTS = [
  { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
  { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
  { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
  { category: "Vegetable", price: "$2", stocked: true, name: "Spinach" },
  { category: "Vegetable", price: "$4", stocked: false, name: "Pumpkin" },
  { category: "Vegetable", price: "$4", stocked: true, name: "Peas" }
];

function App() {
  const [showStockedOnly, setShowStockedOnly] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <div className="container my-3">
      <SearchBar
        showStockedOnly={showStockedOnly}
        onStockedOnlyChange={setShowStockedOnly}
        search={search}
        onSearchChange={setSearch}
      />
      <ProductTable products={PRODUCTS} showStockedOnly={showStockedOnly} search={search} />
    </div>
  );
}

function SearchBar({ showStockedOnly, onStockedOnlyChange, onSearchChange, search }) {
  return (
    <div>
      <div className="mb-3">
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="recherche..."
        />
        <CheckBox
          id="stocked"
          checked={showStockedOnly}
          onChange={() => onStockedOnlyChange(!showStockedOnly)}
          label="n'afficher que les produits en stock"
        />
      </div>
    </div>
  );
}

function ProductTable({ products, showStockedOnly, search }) {
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesStock = showStockedOnly ? product.stocked : true;
    return matchesSearch && matchesStock;
  });

  const rows = [];
  let lastCategory = null;

  for (let product of filteredProducts) {
    if (product.category !== lastCategory) {
      rows.push(<ProductCategoryRow key={product.category} name={product.category} />);
    }
    lastCategory = product.category;
    rows.push(<ProductRow product={product} key={product.name} />);
  }

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Prix</th>
        </tr>
      </thead>
      <tbody>
        {rows}
      </tbody>
    </table>
  );
}

export default App;