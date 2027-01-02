import Rules from "./pages/rules"
import {Header , Footer} from "./pages/need"
import "./App.css"
import Home from "./pages/home"
import {BrowserRouter , Routes , Route} from "react-router-dom"
import About from "./pages/about"
import Contact from "./pages/contact"
import ProductList from "./products/product_list"
import MovieForm from "./pages/movie_form"
import StoreApi from "./products/store"
import StoreProduct from "./products/store_product"
import SnackCreateForm from "./products/add_snack"

function App(){ 
  return (
    <BrowserRouter>
      <Header />
      <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/products" element={<ProductList/>} />
          <Route path="/movie/form" element={<MovieForm/>} />
          <Route path="/store/api" element={<StoreApi/>} />
          <Route path="/store/api/:id" element={<StoreProduct/>} />
          <Route path="/store/api/add/" element={<SnackCreateForm/>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App;