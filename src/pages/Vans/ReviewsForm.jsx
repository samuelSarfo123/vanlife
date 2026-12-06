import React from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getVan, createReview } from "../../api"

export default function ReviewsForm() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [van, setVan] = React.useState(null)
    const [rating, setRating] = React.useState(5)
    const [text, setText] = React.useState("")
    const [loading, setLoading] = React.useState(true)
    const [submitting, setSubmitting] = React.useState(false)
    const [error, setError] = React.useState("")

    React.useEffect(() => {
        async function loadVan() {
            try {
                const data = await getVan(id)
                setVan(data)
            } catch (err) {
                console.error(err)
                setError("Could not load van.")
            } finally {
                setLoading(false)
            }
        }

        loadVan()
    }, [id])

    async function handleSubmit(e) {
        e.preventDefault()

        if (!text.trim()) {
            setError("Please write a review.")
            return
        }

        try {
            setSubmitting(true)
            setError("")

            await createReview({
                vanId: van.id,
                hostId: van.hostId,
                customerId: "customer123",
                customerName: "Sammy",
                rating: Number(rating),
                text: text.trim()
            })

            alert("Review submitted successfully!")

            navigate(`/vans/${id}`)
        } catch (err) {
            console.error(err)
            setError("Something went wrong while submitting your review.")
        } finally {
            setSubmitting(false)
        }
    }

    if (loading) {
        return <h2>Loading...</h2>
    }

    if (error && !van) {
        return <h2>{error}</h2>
    }

    return (
        <section className="review-form">

            <h1>Review {van.name}</h1>

            <form onSubmit={handleSubmit}>

                <label>
                    Rating
                </label>

                <select
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                >
                    <option value="5">★★★★★ - Excellent</option>
                    <option value="4">★★★★ - Very good</option>
                    <option value="3">★★★ - Good</option>
                    <option value="2">★★ - Fair</option>
                    <option value="1">★ - Poor</option>
                </select>

                <label>
                    Your review
                </label>

                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Tell us about your experience with this van..."
                    rows="6"
                    required
                />

                {error && (
                    <p>{error}</p>
                )}

                <button
                    type="submit"
                    disabled={submitting}
                >
                    {submitting
                        ? "Submitting..."
                        : "Submit Review"
                    }
                </button>

            </form>

        </section>
    )
}