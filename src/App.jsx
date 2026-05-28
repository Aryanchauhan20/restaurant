import { useState } from "react";
import FoodItem from "./components/FoodItem";
import Cart from "./components/Cart";

function App() {

  const [cart, setCart] = useState([]);

  const foods = [
    { id: 1, name: "Burger", price: 120 },
    { id: 2, name: "Pizza", price: 250 },
    { id: 3, name: "Pasta", price: 180 }
  ];

  function addToCart(food) {

    setCart([...cart, food]);
  }

  return (
    <div style={{padding:"20px"}}>

      <h1>Restaurant Ordering App</h1>

      <h2>Menu</h2>

      {
        foods.map(food => (
          <FoodItem
            key={food.id}
            food={food}
            addToCart={addToCart}
          />
        ))
      }

      <Cart cart={cart} />

    </div>
  );
}

export default App;