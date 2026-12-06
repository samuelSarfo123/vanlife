
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import Layout from "./components/Layout"
import Income from "./pages/Host/Income"
import Reviews from "./pages/Host/Reviews"
import HostVans from "./pages/Host/HostVans"
import VanDetails from "./pages/Vans/VanDetails"
import About from "./pages/About"
import Vans from "./pages/Vans/Vans"
import Login from "./pages/Login"
import AuthRequired from "./components/AuthRequired"
import NotFound from "./pages/NotFound"
import Booking from "./pages/Vans/Booking"
import ReviewsForm from "./pages/Vans/ReviewsForm"
import HostVanDetails from "./pages/Host/HostVanDetails"
import HostVanInfo from "./pages/Host/HostVanInfo"
import HostVanPricing from "./pages/Host/HostVanPricing"
import HostVanPhoto from "./pages/Host/HostVanPhoto"
import HostLayout from "./components/HostLayout"
import Dashboard from "./pages/Host/Dashboard"
import "./server"


function App() {
    return(
        <BrowserRouter>
           <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="Vans" element={<Vans />} />
                <Route path="vans/:id" element={<VanDetails />} />
                 <Route path="/vans/:id/book"  element={<Booking />}/>
                <Route path="/vans/:id/review" element={<ReviewsForm />} />
                <Route path="login" element={<Login />} />
               

                <Route element={<AuthRequired />}>
                   <Route path="host" element={<HostLayout />}>
                        <Route index element={<Dashboard />} />
                        <Route path="income" element={<Income />} />
                        <Route path="reviews" element={<Reviews />} />
                        <Route path="vans" element={<HostVans />} />
                        <Route path="vans/:id" element={<HostVanDetails />} >
                          <Route index element={<HostVanInfo />} />
                          <Route path="pricing" element={<HostVanPricing />}/>
                          <Route path="photos" element={<HostVanPhoto />}/>
                        </Route>
                   </Route>
                </Route>
             <Route path="*" element={<NotFound />} />    
            </Route>
         </Routes> 
        </BrowserRouter>
    )
}

export default App