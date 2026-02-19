import React, { useEffect, useState } from "react";

import '../Components/food.css'

const NewCart = () => {
  const [cart, setCart] = useState([]);
  // console.log(cart)

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    

    const mergedItems = [];
    
    storedCart.forEach(item => {
      // Try to find if this item already exists in mergedItems
      const existingIndex = mergedItems.findIndex(mergedItem => {
        // Try multiple ways to match items
        if (mergedItem.id && item.id && mergedItem.id === item.id) return true;
        if (mergedItem.title === item.title) return true;
        
        
        if (mergedItem.image && item.image && mergedItem.image === item.image) return true;
        
        return false;
      });
      
      if (existingIndex >= 0) {
//         // Merge with existing item - increase quantity
        mergedItems[existingIndex].qty = 
          (parseInt(mergedItems[existingIndex].qty) || 1) + 
          (parseInt(item.qty) || 1);
      } else {
        // Add as new item
        mergedItems.push({
          ...item,
          id: item.id || item.title || `item-${Date.now()}`, // Ensure unique ID
          price: parseFloat(item.price) || 10,
          qty: parseInt(item.qty) || 1
        });
      }
    });
    
//     // Save the merged cart back to localStorage
   localStorage.setItem("cart", JSON.stringify(mergedItems));
    
    setCart(mergedItems);
    
//     // Debug
   console.log("Original:", storedCart);
    console.log("Merged:", mergedItems);
  }, []);

  const updateQuantity = (id, newQty) => {
    if (newQty < 1) {
      // Remove item
      const updatedCart = cart.filter(item => item.id !== id);
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    } else {
      // Update quantity
      const updatedCart = cart.map(item => 
        item.id === id ? { ...item, qty: newQty } : item
      );
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    }
  };


  const removeItem = (id) => {
    const updatedCart = cart.filter(item => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + (parseFloat(item.price) || 0) * (parseInt(item.qty) || 1),
    0
  );

  const totalItems = cart.reduce((sum, item) => sum + (parseInt(item.qty) || 1), 0);

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-8">
          <h4 className="mb-3">My Cart ({totalItems})</h4>

          {cart.length === 0 && (
            <div className="alert alert-info">Cart is empty</div>
          )}

          {cart.map((item) => {
            const itemPrice = parseFloat(item.price) || 0;
            const itemQty = parseInt(item.qty) || 1;
            const itemTotal = itemPrice * itemQty;
            
            return (
              <div className="card mb-3 bg-white" key={item.id}>
                <div className="row g-0 align-items-center">
                  <div className="col-md-3 text-center">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="img-fluid p-2"
                        style={{ maxHeight: "120px" }}
                      />
                    )}
                  </div>

                  <div className="col-md-6">
                    <div className="card-body">
                      <h5 className="card-title">{item.title}</h5>
                      <p className="mb-1">₹{itemPrice.toFixed(2)}</p>
                      
                      <div className="d-flex align-items-center mt-2">
                        <button 
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => updateQuantity(item.id, itemQty - 1)}
                        >
                          -
                        </button>
                        <span className="mx-2">Qty: {itemQty}</span>
                        <button 
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => updateQuantity(item.id, itemQty + 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-3 text-center">
                    <h6>₹{itemTotal.toFixed(2)}</h6>
                    <button 
                      className="btn btn-sm btn-danger mt-2"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>


        <div className="col-md-4">
          <div className="card bg-white">
           <div className="card-body bg-white">
             <h5 className="mb-3">PRICE DETAILS</h5>
              <hr />

              <div className="d-flex justify-content-between">
                <span>Price ({totalItems} items)</span>
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>

              <div className="d-flex justify-content-between">
                <span>Delivery Charges</span>
               <span className="text-success">FREE</span>
             </div>

             <hr />

              <div className="d-flex justify-content-between fw-bold">
                <span>Total Amount</span>
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>

             <button className="btn btn-warning w-100 mt-3">
               PLACE ORDER
               </button>
              

              <div className="mt-3 small text-muted">
                <p>Items in cart: {cart.length} unique items</p>
                <p>Total quantity: {totalItems} items</p>
              </div>
           </div>
         </div>
        </div>
      </div>
    </div>
  );
}


export default NewCart;