import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = "https://dummyjson.com/products";

  console.log(API_URL);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(API_URL);
      setProducts(response.data.products);

    } catch (err) {
      if(err.response) {
        setError (
          `Error: ${err.response.status} - ${err.response.data.message}`
        )
      } else {
        setError("Failed to fetch products.");
      }

    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>{error}</p>
  }


  return (
    <div>
      <h1>Products List</h1>

      {products.map((product) => (
        <div key={product.id}>
          <img
          src={product.thumbnail}
          alt={product.title}
          width="200"
          />
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          </div>
      ))}

    

    </div>
  )
}

export default App
