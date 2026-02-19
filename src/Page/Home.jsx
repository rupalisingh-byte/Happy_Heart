import { useEffect, useState } from "react";
import Header from "../Components/Header";
import { foodData } from "../Components/data";
import Card from "../Components/Card";

function Home() {
  const [cartItems, setCartItems] = useState([]);


  const addToCart = (item) => {
    setCartItems((prev) => [...prev, item]);
  };

  useEffect(() => {
    //  let apr = localStorage.getItem("cart")
    //  apr= JSON.parse(apr);
    //  apr = [...apr,...cartItems.filter(i=>!apr.includes(i))]
    // localStorage.setItem("cart", JSON.stringify(apr));
    localStorage.setItem("cart", JSON.stringify(cartItems));

  }, [cartItems]);

  return (
    <div className="App">
      {/* <Header /> */}

      <div className="food-section">
        <div className="layout">
          {foodData.map((item) => (

            <Card
              key={item.id}
              image={item.image}
              title={item.title}
              price={item.price}
              description={item.description}
              handelCard={() => addToCart(item)}
              addToCart={true}
            />
          ))}
        </div>
      </div>

    </div>
  );
}

export default Home;
