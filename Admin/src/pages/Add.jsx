import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Upload, X } from 'lucide-react';

const Add = () => {
 
  const url = "http://localhost:5000";
  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "salad"
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data => ({ ...data, [name]: value }));
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", Number(data.price));
    formData.append("category", data.category);
    formData.append("image", image);

    try {
      const response = await axios.post(`${url}/api/food/add`, formData);
      if (response.data.success) {
        setData({
          name: "",
          description: "",
          price: "",
          category: "salad"
        });
        setImage(false);
        toast.success(response.data.message);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="p-6 sm:p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
            <span className="w-2 h-8 bg-orange-500 rounded-full"></span>
            Add New Food Item
          </h2>

          <form onSubmit={onSubmitHandler} className="space-y-6">
            {/* Image Upload Section */}
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Upload Image</p>
              <div className="flex items-center justify-center w-full">
                <label htmlFor="image" className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 ${image ? 'border-orange-400 bg-orange-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'}`}>
                  {image ? (
                    <div className="relative w-full h-full p-2">
                      <img src={URL.createObjectURL(image)} alt="Preview" className="w-full h-full object-contain rounded-lg" />
                      <button
                        type="button"
                        onClick={(e) => { e.preventDefault(); setImage(false); }}
                        className="absolute top-4 right-4 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <div className="p-4 bg-orange-100 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Upload className="w-10 h-10 text-orange-600" />
                      </div>
                      <p className="mb-2 text-sm text-gray-500"><span className="font-semibold text-orange-600">Click to upload</span> or drag and drop</p>
                      <p className="text-xs text-gray-400">PNG, JPG or WEBP (Max. 5MB)</p>
                    </div>
                  )}
                  <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden required />
                </label>
              </div>
            </div>

            {/* Product Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Product Name</label>
              <input
                onChange={onChangeHandler}
                value={data.name}
                type="text"
                name="name"
                id="name"
                placeholder="Type name here..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all outline-none text-gray-700 font-medium"
                required
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <label htmlFor="description" className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Product Description</label>
              <textarea
                onChange={onChangeHandler}
                value={data.description}
                name="description"
                id="description"
                rows="4"
                placeholder="Write content here..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all outline-none text-gray-700 font-medium resize-none"
                required
              ></textarea>
            </div>

            {/* Category & Price */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="category" className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Product Category</label>
                <div className="relative">
                  <select
                    onChange={onChangeHandler}
                    name="category"
                    id="category"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all outline-none text-gray-700 font-medium appearance-none cursor-pointer bg-white"
                  >
                    <option value="salad">Salad</option>
                    <option value="rolls">Rolls</option>
                    <option value="deserts">Deserts</option>
                    <option value="sandwiches">Sandwiches</option>
                    <option value="cake">Cake</option>
                    <option value="pure veg">Pure Veg</option>
                    <option value="pasta">Pasta</option>
                    <option value="noodles">Noodles</option>
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="price" className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Product Price</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">$</span>
                  <input
                    onChange={onChangeHandler}
                    value={data.price}
                    type="number"
                    name="price"
                    id="price"
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all outline-none text-gray-700 font-medium"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full md:w-auto px-10 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-lg shadow-orange-200 transition-all duration-300 hover:-translate-y-1 active:scale-95"
            >
              ADD PRODUCT
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Add;
