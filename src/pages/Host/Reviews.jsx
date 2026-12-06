import React from "react"
import { BsStarFill } from "react-icons/bs"
import { getReviewsByHost } from "../../api"
export default function Reviews() {
 
    const [reviewsData, setReviewsData] = React.useState([])
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState("")

    React.useEffect(() => {
    async function loadReviews() {
        try {
            const data = await getReviewsByHost("123")
            setReviewsData(data)
        } catch (err) {
            console.error(err)
            setError("Could not load reviews.")
        } finally {
            setLoading(false)
        }
    }

        loadReviews()
     }, [])

     if (loading) {
    return <h2>Loading reviews...</h2>
  }

   if (error) {
    return <h2>{error}</h2>
   }

 // Calculate average rating
    const averageRating =
        reviewsData.reduce((total, review) => total + review.rating, 0) /
        reviewsData.length

    // Calculate how many reviews have each rating
    const ratingCounts = [5, 4, 3, 2, 1].map((rating) => {
        const count = reviewsData.filter(
            (review) => review.rating === rating
        ).length

        const percentage =
            reviewsData.length > 0
                ? (count / reviewsData.length) * 100
                : 0

        return {
            rating,
            count,
            percentage,
        }
    })

    return (
        <section className="host-reviews">

            {/* Rating Summary */}
            <div className="reviews-summary">

                <div className="top-text">
                    <h2>Your reviews</h2>

                    <p>
                        Last <span>30 days</span>
                    </p>
                </div>

                <div className="rating-summary">

                    <div className="average-rating">
                        <h1>{averageRating.toFixed(1)}</h1>

                        <div className="rating-stars">
                            {[...Array(5)].map((_, index) => (
                                <BsStarFill
                                    key={index}
                                    className="review-star"
                                />
                            ))}
                        </div>

                        <p>
                            Based on {reviewsData.length} reviews
                        </p>
                    </div>


                    {/* Rating Breakdown */}
                    <div className="rating-breakdown">

                        {ratingCounts.map((item) => (
                            <div
                                className="rating-row"
                                key={item.rating}
                            >

                                <span className="rating-number">
                                    {item.rating}
                                </span>

                                <BsStarFill className="small-star" />

                                <div className="rating-bar">
                                    <div
                                        className="rating-bar-fill"
                                        style={{
                                            width: `${item.percentage}%`,
                                        }}
                                    ></div>
                                </div>

                                <span className="rating-percentage">
                                    {Math.round(item.percentage)}%
                                </span>

                            </div>
                        ))}

                    </div>

                </div>
            </div>


            {/* Individual Reviews */}
            <div className="reviews-list">

                <h3>
                    Reviews ({reviewsData.length})
                </h3>

                {reviewsData.map((review) => (
                    <div
                        key={review.id}
                        className="review-container"
                    >

                        <div className="review">

                            <div className="review-stars">
                                {[...Array(review.rating)].map(
                                    (_, index) => (
                                        <BsStarFill
                                            key={index}
                                            className="review-star"
                                        />
                                    )
                                )}
                            </div>

                            <div className="review-info">
                                <p className="name">
                                    {review.customerName}
                                </p>

                                <p className="date">
                                    {review.date}
                                </p>
                            </div>

                            <p className="review-text">
                                {review.text}
                            </p>

                        </div>

                        <hr />

                    </div>
                ))}

            </div>

        </section>
    )
}
