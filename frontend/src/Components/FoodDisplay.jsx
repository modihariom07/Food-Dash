import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import FoodItem from "./FoodItem";


const FoodDisplay = ({ category }) => {

  const { food_list } = useContext(StoreContext);

  // 🔥 FILTER LOGIC
  const filteredFood = food_list.filter((item) => {
    return category === "All" || item.category === category;
  });


  return (
    <div className="mx-5">

      <h2 className="font-medium mb-5 text-2xl lg:text-4xl">
        Top dishes near you
      </h2>

      <div className=" grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 text-center gap-5 mt-4">

        {filteredFood.map((item) => (
         <FoodItem key={item._id} item={item}/>
        ))}

      </div>

    </div>
  );
};

export default FoodDisplay;