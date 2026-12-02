import { useState } from "react";
import API from "../api";

function Register() {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        image: null,
    });

    const [preview, setPreview] = useState(null);

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        if (name === "image") {
            const file = files[0];

            setFormData({ ...formData, image: file });
            setPreview(file ? URL.createObjectURL(file) : null);
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append("username", formData.username);
        data.append("email", formData.email);
        data.append("password", formData.password);

        if (formData.image) {
            data.append("image", formData.image);
        }

        try {
            await API.post("register/", data);
            alert("Registration successful!");
        } catch (error) {
            console.log(error.response?.data);
            alert("Registration failed. Check the details.");
        }
    };

    return (
        <div>
            <h2>Create Account</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    required
                />

                <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleChange}
                />

                {preview && (
                    <img
                        src={preview}
                        alt="Profile preview"
                        width="100"
                    />
                )}

                <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default Register;