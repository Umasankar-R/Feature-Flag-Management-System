import {
    createContext,
    useContext,
    useState
} from "react";

const AuthContext =
    createContext();

export const AuthProvider =
    ({ children }) => {

        const [auth, setAuth] =
            useState(

                JSON.parse(
                    localStorage.getItem("auth")
                )

            );

        const login = (data) => {

            localStorage.setItem(
                "auth",
                JSON.stringify(data)
            );

            setAuth(data);

        };

        const logout = () => {

            localStorage.removeItem(
                "auth"
            );

            setAuth(null);

        };

        return (

            <AuthContext.Provider
                value={{
                    auth,
                    login,
                    logout
                }}
            >

                {children}

            </AuthContext.Provider>

        );

    };

export const useAuth =
    () => useContext(AuthContext);