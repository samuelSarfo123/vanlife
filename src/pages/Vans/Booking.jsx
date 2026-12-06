import React from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getVan, createBooking } from "../../api"

export default function Bookings() {
    const { id } = useParams()
    const navigate = useNavigate() 

    const [vans, setVans] = React.useState(null)
    const [startDate, setStartDate] = React.useState("")
    const [endDate, setEndDate] = React.useState("")
    const [loading, setLoading] = React.useState(true)
    const [bookings, setBookings] = React.useState(false)
    const [error, setError] = React.useState("")


    React.useEffect(() => {
        async function loadVan() {
            try {
                const data = await getVan(id)
                setVans(data)
            } catch (err) {
                setError("Could not load van.")
            } finally {
                setLoading(false)
            }
        }

        loadVan()
    }, [id])

        function calculateDays() {
        if (!startDate || !endDate) return 0

        const start = new Date(startDate)
        const end = new Date(endDate)

        const difference = end - start
        const days = difference / (1000 * 60 * 60 * 24)

        return days
    }

     async function handleBooking(e) {
        e.preventDefault()

        setError("")

        const days = calculateDays()

        if (days <= 0) {
            setError("Please choose valid dates.")
            return
        }

        try {
            setBookings(true)

            const totalPrice = days * Number(vans.price)

            await createBooking({
                vanId: vans.id,
                vanName: vans.name,

                // Temporary customer ID
                // We'll replace this with Firebase Auth later
                customerId: "customer123",
                customerName: "Customer",

                hostId: vans.hostId,

                startDate,
                endDate,

                pricePerDay: Number(vans.price),
                totalPrice,

                status: "confirmed"
            })

            alert("Van booked successfully!")

            navigate("/vans")
        } catch (err) {
            console.error(err)
            setError("Something went wrong while booking.")
        } finally {
            setBookings(false)
        }
    }

    if (loading) {
        return <h2>Loading...</h2>
    }

    if (error && !vans) {
        return <h2>{error}</h2>
    }

    return (
        <section className="booking-page">

            <h1>Rent {vans.name}</h1>

            <p>
                ${vans.price} per day
            </p>

            <form onSubmit={handleBooking}>

                <label>
                    Start date
                </label>

               <input
                    id="booking-start-date"
                    type="date"
                    autoComplete="off"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                />


                <label>
                    End date
                </label>

                <input
                    id="booking-end-date"
                    type="date"
                    autoComplete="off"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                />

                {startDate && endDate && calculateDays() > 0 && (
                    <p>
                        Total: $
                        {calculateDays() * Number(vans.price)}
                    </p>
                )}

                {error && (
                    <p>{error}</p>
                )}

                <button
                    type="submit"
                    disabled={bookings}
                >
                    {bookings ? "Booking..." : "Confirm Rental"}
                </button>

            </form>

        </section>
    )



}