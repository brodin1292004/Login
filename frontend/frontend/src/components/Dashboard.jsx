import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Dashboard() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("access");

        API.get("profile/", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
        .then((response) => {
            setProfile(response.data);
        })
        .catch((error) => {
            console.log(error.response?.data);
            localStorage.removeItem("access");
            localStorage.removeItem("refresh");
            navigate("/login");
        });
    }, [navigate]);

    const logout = () => {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        navigate("/login");
    };

    if (!profile) {
        return <h2>Loading profile...</h2>;
    }

    return (
        <div>
            <h1>Welcome, {profile.username}!</h1>

            {profile.image && (
                <img
                    src={profile.image}
                    alt="Profile"
                    width="150"
                    height="150"
                    style={{
                        borderRadius: "50%",
                        objectFit: "cover",
                    }}
                />
            )}

            <p>Email: {profile.email}</p>

            <h3>Login Successful!</h3>

            <button onClick={logout}>Logout</button>
        </div>
    );
}

export default Dashboard;