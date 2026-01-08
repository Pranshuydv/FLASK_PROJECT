import Navbar from "../components/Navbar"

const Dashboard = () => {
    return (
        <>
            <Navbar />
            <div className="p-10">
                <h2 className="text-2xl font-bold">Welcome to Dashboard</h2>
                <p className="text-gray-600 mt-2">
                    Login-Register-logout-Dashboard
                </p>
            </div>
        </>
    )
}

export default Dashboard
