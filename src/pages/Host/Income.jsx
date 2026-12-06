import React from "react"
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts"

import { getBookingHost } from "../../api"

export default function Income() {
    const [bookings, setBookings] = React.useState([])
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState("")

    React.useEffect(() => {
        async function loadBookings() {
            try {
                const data = await getBookingHost("123")
                setBookings(data)
            } catch (err) {
                console.error(err)
                setError("Could not load booking income.")
            } finally {
                setLoading(false)
            }
        }

        loadBookings()
    }, [])

    if (loading) {
        return <h2>Loading income...</h2>
    }

    if (error) {
        return <h2>{error}</h2>
    }

    const totalIncome = bookings.reduce(
        (total, booking) =>
            total + Number(booking.totalPrice || 0),
        0
    )

    const incomeData = bookings.map((booking) => ({
        month: new Date(booking.startDate).toLocaleDateString(
            "en-US",
            { month: "short" }
        ),
        income: Number(booking.totalPrice || 0)
    }))

    return (
        <section className="host-income">

            <h1>Income</h1>

            <p>
                Last <span>30 days</span>
            </p>

                        
            <h2>${totalIncome.toLocaleString()}</h2>

            <div className="income-chart">
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={incomeData}>
                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis dataKey="month" />

                        <YAxis />

                        <Tooltip />

                        <Line
                            type="monotone"
                            dataKey="income"
                            stroke="#FF8C38"
                            strokeWidth={3}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            <div className="info-header">
                <h3>
                    Your transactions ({bookings.length})
                </h3>

                <p>
                    Last <span>30 days</span>
                </p>
            </div>

            <div className="transactions">

                {bookings.map((booking) => (
                    <div
                        key={booking.id}
                        className="transaction"
                    >
                        <h3>
                            ${booking.totalPrice}
                        </h3>

                        <p>
                            {booking.vanName}
                        </p>

                        <p>
                            {booking.startDate} → {booking.endDate}
                        </p>

                        <p>
                            ${booking.pricePerDay}/day
                        </p>

                        <p>
                            Status: {booking.status}
                        </p>
                    </div>
                ))}

            </div>

        </section>
    )
}