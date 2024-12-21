import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/frontend_assets/assets";
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
// this is to show products
  const [filterProducts, setFilterProducts] = useState([])
//  for filter the category
  const [category, setCategory] = useState([])
  const [subcategory, setSubCategory] = useState([])

const [sortType, setSortType] = useState('relavent')

// toggle category for products

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value))
    }
    else {
      setCategory(prev => [...prev, e.target.value])
    }
  }

// toggle sub-category for products

  const toggleSubCategory = (e) => {
    if (subcategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value))
    }
    else{
      subcategory(prev => [...prev, e.target.value])
    }
  }

  const applyFilter = () => {
    let productscopy = products.slice()

    if (category.length > 0) {
      productscopy = productscopy.filter(item => category.includes(item.category))
    }

    if (showSearch && search) {
      productscopy = productscopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    }
    
    if(subcategory.length >0){
      productscopy = productscopy.filter(item => subcategory.includes(item.subcategory))
    }

    setFilterProducts(productscopy)
  }

  const sortProduct = () => {
    let filterProductCopy = filterProducts.slice()

    switch (sortType) {
      case 'low-high':
        setFilterProducts(filterProductCopy.sort((a,b) =>(a.price - b.price)))
        break;

        case 'high-low' :
        setFilterProducts(filterProductCopy.sort((a,b) => (b.price - a.price)))
        break

      default:
        applyFilter();
        break
    }
  }
  
  useEffect(() => {
    applyFilter()
  }, [category, subcategory, search, showSearch, products])

  useEffect(() => {
    sortProduct()
  }, [sortType])

  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">
      {/* Filter options */}
      <div className="min-w-60">
        <p onClick={() => setShowFilter(!showFilter)} className="my-2 text-xl flex items-center cursor-pointer gap-2">
          Filters
          <img src={assets.dropdown_icon} className={`h-3 sm:hidden ${showFilter ? 'rotate-90': ''}`} alt="" />
        </p>

        {/* category filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className="mb-3 text-sm font-medium">Categories</p>
        <div className="flex flex-col gap-2 text-sm font-light">
         
          <p className="flex gap-2">
            <input type="checkbox" className="w-3" value={'Men'} onChange={toggleCategory}/>Men
          </p>

          <p className="flex gap-2">
            <input type="checkbox" className="w-3" value={'Women'} onChange={toggleCategory}/>Women
          </p>

          <p className="flex gap-2">
            <input type="checkbox" className="w-3" value={'Kids'} onChange={toggleCategory}/>Kids
          </p>
        </div>

        </div>

        {/* subctegory filter */}
        <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className="mb-3 text-sm font-medium">Type</p>
        <div className="flex flex-col gap-2 text-sm font-light">
         
          <p className="flex gap-2">
            <input type="checkbox" className="w-3" value={'Topwear'} onChange={toggleSubCategory}/>Topwear
          </p>

          <p className="flex gap-2">
            <input type="checkbox" className="w-3" value={'Bottomwear'} onChange={toggleSubCategory}/>Bottomwear
          </p>

          <p className="flex gap-2">
            <input type="checkbox" className="w-3" value={'Winterwear'} onChange={toggleSubCategory}/>Winterwear
          </p>
        </div>

        </div>
      </div>
      {/* Right Side */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={'ALL'} text2={'COLLECTIONS'}/>
          {/* Product Sort */}
          <select onChange={(e) => setSortType(e.target.value)} className="border-2 border-gray-300 text-sm px-2">
            <option value="relavent">Sort by: Relavent</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

{/* map products */}
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
  {
    filterProducts.map((item, index) => (
      <ProductItem key={index} id={item._id} name={item.name} image={item.image} price={item.price}/>
    ))
  }
</div>
      </div>
    </div>
  );
};

export default Collection;
