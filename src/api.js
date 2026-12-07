
import { initializeApp } from "firebase/app"
import {
    getFirestore,
    collection,
    doc,
    getDocs,
    getDoc,
    query,
    where,
    addDoc,
    serverTimestamp,
} from "firebase/firestore/lite"


const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "vanlife-936d7.firebaseapp.com",
  projectId: "vanlife-936d7",
  storageBucket: "vanlife-936d7.firebasestorage.app",
  messagingSenderId: "654974668332",
  appId: "1:654974668332:web:1650bba5758dc91b524b89"
};

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)


const vansCollectionRef = collection(db, "vans")
// Gets all vans belonging to vans id from the Firestore "vans" collection.
export async function getVans() {
    const snapshot = await getDocs(vansCollectionRef)
    const vans = snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
    }))
    return vans
}

export async function getVan(id) {
    const docRef = doc(db, "vans", id)
    const snapshot = await getDoc(docRef)
    return {
        ...snapshot.data(),
        id: snapshot.id
    }
}
// Gets all vans belonging to host 123 from the Firestore "vans" collection.
export async function getHostVans() {
    const q = query(vansCollectionRef, where("hostId", "==", "123"))
    const snapshot = await getDocs(q)
    const vans = snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
    }))
    return vans
}



// Handles user login by sending credentials to the API
// and returning the user's login result.
export async function loginUser(creds) {
    const res = await fetch(
        creds ? "/api/login" : "/api/login/demo",
        {
            method: "POST",
            body: creds ? JSON.stringify(creds) : undefined,
        }
    )

    const data = await res.json()

    if (!res.ok) {
        throw {
            message: data.message,
            statusText: res.statusText,
            status: res.status,
        }
    }

    return data
}

// ===============================
// BOOKINGS
// ===============================

const bookingsCollectionRef = collection(db, "bookings")

export async function createBooking(bookingData) {
    const docRef = await addDoc(bookingsCollectionRef, {
        ...bookingData,
        createdAt: serverTimestamp(),
    })

    return {
        id: docRef.id,
        ...bookingData,
        }
}

export async function getBookingHost(hostId) {
    const q =query(bookingsCollectionRef, where("hostId", "==", hostId))

    const snapshot = await getDocs(q)

    return snapshot.docs.map(doc => ({
        ...doc.data(),
        id:doc.id
    }))
}

export async function getBookingByCustomer(customerId) {
    const q = query(bookingsCollectionRef, where("customerId", "==", customerId))

    const snapshot = await getDocs(q)

    return snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
    }))
}

// ===============================
// REVIEWS
// ===============================

const reviewsCollectionRef = collection(db, "reviews")

export async function createReviews(reviewsData) {
    const docRef = await addDoc(reviewsCollectionRef, {
        ...reviewsData,
        createdAt: serverTimestamp(),   
    })

    return {
        id: docRef.id,
        ...reviewsData,
    }
}

export async function getReviewsByHost(hostId) {
    const q = query(
        reviewsCollectionRef,
        where("hostId", "==", hostId)
    )

    const snapshot = await getDocs(q)

    return snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
    }))
}



export async function getReviewsByVan(vanId) {
    const q = query(
        reviewsCollectionRef,
        where("vanId", "==", vanId)
    )

    const snapshot = await getDocs(q)

    return snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
    }))
}

export async function createReview(reviewData) {
    const docRef = await addDoc(reviewsCollectionRef, {
        ...reviewData,
        createdAt: serverTimestamp(),
    })

    return {
        id: docRef.id,
        ...reviewData,
    }
}

