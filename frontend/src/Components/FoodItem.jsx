import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";


const FoodItem = ({ item }) => {


  // use conetxt for add button on card
  const { cart, addToCart, removeFromCart } = useContext(StoreContext);
  const quantity = cart[item._id] || 0;



  return (
    <div className="border-0.5 shadow-orange-500 shadow-xs rounded-2xl overflow-hidden bg-white w-full ">
      <div className="relative">
        <img src={item.image} className="w-full object-cover" />
      </div>

      <div className="p-3">
        <h3 className="text-sm lg:text-xl font-medium text-gray-900 mb-1">
          {item.name}
        </h3>

        <p className="text-[11px] lg:text-xs text-gray-500 line-clamp-2 mb-2 leading-relaxed">
          {item.description}
        </p>
        <div className="flex items-center gap-1 mb- text-yellow-500  ">
          ★★★★★
          <span className="text-gray-500">(127)</span>
        </div>

        <div className="flex items-center justify-between mt-2">
          <span className="text-sm font-medium text-green-600">
            ₹ {item.price}
          </span>


          {/* Add / Quantity Button */}
          {quantity === 0 ? (
            <button
              onClick={() => addToCart(item._id)}
              className="bg-orange-500 text-white text-xs px-3 py-1 rounded-full"
            >
              + Add
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => removeFromCart(item._id)}
                className="bg-orange-500 text-white text-xs w-5 h-5 rounded-full"
              >
                -
              </button>
              <span className="text-sm font-medium">{quantity}</span>
              <button
                onClick={() => addToCart(item._id)}
                className="bg-orange-500 text-white text-xs w-5 h-5 rounded-full"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodItem;
