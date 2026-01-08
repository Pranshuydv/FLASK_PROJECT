import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"


const Login = () => {
    const [message, setMessage] = useState("")
    const [type, setType] = useState("") // success | error
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()

        const res = await fetch("http://localhost:5000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        })

        const data = await res.json()

        if (res.ok) {
            setType("success")
            setMessage(data.message)
            setTimeout(() => navigate("/dashboard"), 1500)
        } else {
            setType("error")
            setMessage(data.message)
            setTimeout(() => setMessage(""), 2000)
        }


    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            {message && (
                <div
                    className={`mb-4 p-3 rounded text-center text-sm font-medium
        ${type === "success"
                            ? "bg-green-100 text-green-700 border border-green-300"
                            : "bg-red-100 text-red-700 border border-red-300"
                        }`}
                >
                    {message}
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded shadow-md w-96"
            >
                <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full mb-4 p-2 border rounded"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full mb-4 p-2 border rounded"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button className="w-full bg-blue-600 text-white py-2 rounded">
                    Login
                </button>

                <p className="text-center mt-4">
                    New user?
                    <Link to="/register" className="text-blue-600 ml-1">
                        Register
                    </Link>
                </p>
            </form>
        </div>
    )
}

export default Login
