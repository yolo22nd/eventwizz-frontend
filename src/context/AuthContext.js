import { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export default AuthContext;

export const AuthProvider = ({ children }) => {
    // Dynamic URL from environment variable
    const baseURL = process.env.REACT_APP_API_URL;

    let [authTokens, setAuthTokens] = useState(() => localStorage.getItem('authTokens') ? JSON.parse(localStorage.getItem('authTokens')) : null);
    let [user, setUser] = useState(() => localStorage.getItem('authTokens') ? jwtDecode(localStorage.getItem('authTokens')) : null);
    let [loading, setLoading] = useState(false); // Fix: Was initialized as true logic-wise in updateToken sometimes

    const navigate = useNavigate();

    let loginUser = async (username, password) => {
        console.log("form submitted");
        try {
            let response = await fetch(`${baseURL}/api/token/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });
            let data = await response.json();
            console.log('data:', data);

            if (response.status === 200) {
                setAuthTokens(data);
                let user = jwtDecode(data.access);
                setUser(user);

                localStorage.setItem('authTokens', JSON.stringify(data));

                if (user.is_student) {
                    navigate('/student');
                } else if (user.is_faculty) {
                    navigate('/faculty');
                } else if (user.is_committee) {
                    navigate("/committee");
                } else {
                    console.error('User type not recognized', user);
                }
            } else {
                alert("Invalid Credentials");
            }
        } catch (error) {
            console.error("Login failed:", error);
            alert("Login failed. Check server connection.");
        }
    };

    let registerUser = async (username, password) => {
        console.log("form submitted");
        try {
            let response = await fetch(`${baseURL}/api/register/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });
            let data = await response.json();
            console.log('data:', data);

            if (response.status === 201) {
                console.log("User registered successfully");
                // navigate('/login')
            } else {
                alert("Something went wrong while Registering");
            }
        } catch (error) {
            console.error("Registration failed:", error);
        }
    };

    let updateToken = async () => {
        console.log("update token called");
        try {
            let response = await fetch(`${baseURL}/api/token/refresh/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ 'refresh': authTokens?.refresh })
            });
            let data = await response.json();

            if (response.status === 200) {
                setAuthTokens(data);
                setUser(jwtDecode(data.access));
                localStorage.setItem('authTokens', JSON.stringify(data));
            } else {
                logOutUser();
            }
        } catch (error) {
            console.error("Token refresh failed", error);
            logOutUser();
        }

        if (loading) {
            setLoading(false);
        }
    };

    let logOutUser = () => {
        console.log("logout called");
        setAuthTokens(null);
        setUser(null);
        localStorage.removeItem("authTokens");
        navigate('/login');
    };

    let contextData = {
        user: user,
        authTokens: authTokens,
        loginUser: loginUser,
        registerUser: registerUser,
        logOutUser: logOutUser,
    };

    useEffect(() => {
        if (loading) {
            updateToken();
        }
        let fourMinutes = 1000 * 60 * 4;
        let interval = setInterval(() => {
            if (authTokens) {
                updateToken();
            }
        }, fourMinutes);

        return () => clearInterval(interval);
    }, [authTokens, loading]);

    return (
        <AuthContext.Provider value={contextData}>
            {loading ? null : children}
        </AuthContext.Provider>
    );
};