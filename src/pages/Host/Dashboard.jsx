import React from "react"
import { Link } from "react-router-dom"
import { getHostVans, getBookingHost } from "../../api"
import { BsStarFill } from "react-icons/bs"

  
export default function Dashboard() {
     const [vans, setVans] = React.useState([])
    const [loading, setLoading] = React.useState(false)
    const [error, setError] = React.useState(null)
    const [booking, setBooking] = React.useState([])

    React.useEffect(() => {
        setLoading(true)
          Promise.all([
          getHostVans(),
          getBookingHost("123")
     ])
            .then(([vansData, bookingData]) => {
            setVans(vansData)
            setBooking(bookingData)
        })  
            .catch(err => setError(err))
            .finally(() => setLoading(false))
    }, [])

     const totalIncome = booking.reduce(
            (total, booking) =>
            total + Number(booking.totalPrice || 0),
              0
           )

    function rendervanElements() {
        const hostVansEls = vans.map((vans) => (
            <div className="host-van-single" key={vans.id}>
                <img src={vans.imageUrl} alt={`photo of ${vans.name}`} />
                <div className="host-van-info">
                    <h3>{vans.name}</h3>
                    <p>{vans.price}</p>
                </div>
                <Link to={`vans/${vans.id}`}>View</Link>
            </div>
        ))

          

        return (
            <div className="host-vans-list">
                <section>{hostVansEls}</section>
            </div>
        )
    }

  if (error) {
    return <h1>Error: {error.message}</h1>
  }

  return(
    <>
     <section className="host-dashboard-earnings">
        <div className="info">
           <h1>Welcome!</h1>
           <p>Income last <span>30 days</span></p>
           <h2>${totalIncome.toLocaleString()}</h2>
        </div>
        <Link to="income">Details</Link>
     </section>

     <section className="host-dashboard-reviews">
       <h2>Reviews score</h2>
        <BsStarFill className="star" />

        <p>
          <span>5.0</span>/5  
        </p>
        <Link to="reviews">Details</Link>
     </section>

     <section className="host-dashboard-vans">
       <div className="top">
          <h2>Your listed vans</h2>
          <Link to="vans">view all</Link>
       </div>

       {
        loading && !vans
        ? <h1>Loading...</h1>
        :(
            <>
              {rendervanElements(vans)}
            </>
        )
       }
     </section>
    </>
  )
     
}