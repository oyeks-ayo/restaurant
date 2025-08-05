import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Products from './components/Products'
import Footer from './components/Footer'

const App = () => {
  const [search, setSearch] = useState('')
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] =useState(true);


  //useEffects helps you automate things
  useEffect(function(){
    fetchProducts()
  }, []) //[] whatever is in here is called dependencies and it controls the rate at which the function fetchProduct() will be firing: It is important
  //filter the products you get from the API by what they type in search box
    const filteredProducts = products.filter(function(pro){
      return pro.title.includes(search) || pro.description.includes(search)
    })
  //logic: A function that sends request to the server
    const fetchProducts = ()=> {
      fetch("https://dummyjson.com/products")
      .then(function(response){
        return response.json()
      })
      .then(function(data){
        setProducts(data.products) //because we just need only the products, we are doing <div className="products"></div>
        setError(false)
        setLoading(false)
      })
      .catch(function(error){
        setError(true);
        setProducts([])
        setLoading(false)
      })
    }

    
  return (
    <>
      <Header/>
      <main>
        <Hero setSearch = {setSearch}/>
        <Products products = {filteredProducts} error = {error} loading = {loading}/>
      </main>
      <Footer/>
    </>
  )
}

export default App