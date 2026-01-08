import { useNavigate } from "react-router-dom"

const Navbar = () => {
    const navigate = useNavigate()

    const logout = () => {
        localStorage.removeItem("token")
        navigate("/")
    }

    return (
        <nav className="bg-gray-800 p-4 flex justify-between text-white">
            <h1 className="font-bold">Dashboard</h1>
            <button
                onClick={logout}
                className="bg-red-500 px-4 py-1 rounded"
            >
                Logout
            </button>
        </nav>
    )
}

export default Navbar
