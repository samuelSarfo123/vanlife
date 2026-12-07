import React from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { loginUser } from "../api"



export default function Login() {
    const [loginFormData, setLoginFormData] = React.useState({
        email: "",
        password: "",
    })
    const [status, setStatus] = React.useState("idle")
    const [error, setError] = React.useState(null)

    const location = useLocation()
    const navigate = useNavigate()
    const from = location.state?.from || "/host"

    function handleSubmit(e) {
        e.preventDefault()
        signIn(loginFormData)
    }

    function signIn(credentials) {
        setStatus("submitting")
        setError(null)

        return loginUser(credentials)
            .then(() => {
                localStorage.setItem("loggedin", true)
                navigate(from, { replace: true })
            })
            .catch(err => {
                setError(err)
            })
            .finally(() => {
                setStatus("idle")
            })
    }

    function handleChange(e) {
        const { name, value } = e.target
        setLoginFormData(prev => ({
            ...prev,
            [name]: value,
        }))
    }
    return (
         <div className="login-page">
        <div className="login-container">
            {
                location.state?.message &&
                <h3 className="login-error">{location.state.message}</h3>
            }
                <h1>sign in your account</h1>
            {
               error?.message && 
               <h3 className="login-error">{error.message}</h3>
            }

            <form onSubmit={handleSubmit} className="login-form">
                <input 
                    name="email"
                    onChange={handleChange}
                    type="email"
                    placeholder="Email address"
                    value={loginFormData.email}
                    autoComplete="username"
                />
                
                <input 
                    name="password"
                    onChange={handleChange}
                    type="password"
                    placeholder="Password"
                    value={loginFormData.password}
                    autoComplete="current-password"
                />

                <button disabled={status === "submitting"}>
                    {status === "submitting" ? "Logging in..." : "Log in"}
                    
                </button>    
                    <button
                    type="button"
                    disabled={status === "submitting"}
                    onClick={() => signIn()}
                >
                    Try host demo
                </button>
            </form>
        </div>
        </div>
    )
}