import { useState } from "react";
import { login } from "../services/authService";
import { useNavigate } from "react-router-dom";
import "../../../../css/Login.css";

function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();
        try {
            const data = await login(email, password);
            localStorage.setItem("token", data.data.token);
            navigate("/home");
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <form className="login-card" onSubmit={handleSubmit}>
            <div className="login-group">
                <label className="login-label" htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    className="input-box"
                    placeholder="Enter your email"
                    value={email} // Giá trị hiển thị trong ô Email được lấy từ State email
                    onChange={(e) => setEmail(e.target.value)} // Khi người dùng nhập hoặc thay đổi nội dung, React gọi setEmail() để cập nhật State.
                    required
                />
            </div>

            <div className="login-group">
                <label className="login-label" htmlFor="password">Password</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    className="input-box"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>

            {/* Hiển thị thông báo lỗi nếu có */}
            {error && (
                <p className="login-error">{error}</p>
            )}

            <button className="login-button" type="submit">Login</button>
        </form>
    );
}

export default LoginForm;