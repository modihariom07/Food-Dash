import React, { useState } from 'react';
import Banner from '../Components/Banner'
import ExploreMenu from '../Components/ExploreMenu'
import FoodDisplay from '../Components/FoodDisplay';
import Footer from '../Components/Footer';
import AppDownload from '../Components/AppDownload';

const Home = () => {

  // to select catogories
  const [category, setCategory] = useState("All");

  return (
    <div>
     <Banner/> 
     <ExploreMenu category={category} setCategory={setCategory}/>
     <FoodDisplay category={category}/>
     <AppDownload/>
    </div>
  )
}

export default Home
