import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import ProductItem from './ProductItem'

const RelatedProducts = ({category, subCategory}) => {
 
    const {products} = useContext(ShopContext)
    const [related, setRelated] = useState([])

    useEffect(() => {
        if(products.length > 0){
            let productscopy = products.slice()
            productscopy = productscopy.filter((item) => category === item.category)
            productscopy = productscopy.filter((item) => subCategory === item.subCategory)
            
            setRelated(productscopy.slice(0, 5));
            
       
        }
    }, [products])
 
    return (
    <div className='my-24'>
      <div className="text-center  text-[3xl] py-2">
        <Title text1={'Related'} text2={'Products'}/>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
{
    related.map((item, index) =>  (
        <ProductItem key={index} name={item.name} id={item._id} image={item.image} price={item.price}/>
    ))
}
      </div>
    </div>
  )
}

export default RelatedProducts
