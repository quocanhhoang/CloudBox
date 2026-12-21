import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();

    function handleLogout() {
        localStorage.removeItem("token");
        // removeItem("token"): Xóa JWT khỏi localStorage.
        navigate("/login", { replace: true });
        // navigate("/login", { replace: true }): Chuyển về Login và thay thế trang hiện tại trong lịch sử điều hướng.
    }

    return (
        <div>
            <h1>Welcome to CloudBox!</h1>
            <p>You have successfully logged in.</p>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}

export default Home;