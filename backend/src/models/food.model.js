import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    image: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "salad",
        "rolls",
        "deserts",
        "sandwiches",
        "cake",
        "pure veg",
        "pasta",
        "noodles",
      ],
    },
  },
  { timestamps: true },
);

const foodModel = mongoose.model("Food", foodSchema);

export {foodModel}
