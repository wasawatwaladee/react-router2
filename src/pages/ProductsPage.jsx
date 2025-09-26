import React from 'react'
import { useLoaderData } from 'react-router'


function ProductsPage() {
  // const items = useLoaderData()
 const {products} = useLoaderData()
 
  return (
    <div>
      
      {/* <ul>
        {items.products.map((item) => (
          <li key={item.id}>title:{item.title}</li>
        ))}
      </ul> */}

      <ul>
        {products.map((item) => (
          <li key={item.id}>title:{item.title}</li>
        ))}
      </ul>
      
      <h1>ProductPage</h1>
    </div>
  )
}

export default ProductsPage