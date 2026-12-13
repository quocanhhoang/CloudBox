import LoginForm from "../features/auth/components/LoginForm";
import "../../css/Login.css";

function Login() {
    return (
        <div className="login-container">
            <h1 className="login-title">CloudBox</h1>
            <LoginForm />
        </div>
    );
}

export default Login;