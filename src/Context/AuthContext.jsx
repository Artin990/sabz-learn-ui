import { createContext, useContext, useState } from "react";
export const AuthContext = createContext();

export default function AuthContextProvider({ children }) {
  const tkLocal = localStorage.getItem("token");
  const [token, setToken] = useState(tkLocal);
  const handleToken = (tk) => {
    if (tk) {
      localStorage.setItem("token", tk);
    } else {
      localStorage.removeItem("token");
    }
    setToken(tk);
  };
  return (
    <AuthContext.Provider value={{ token, handleToken }}>
      {children}
    </AuthContext.Provider>
  );
}
export const getAuth = () => {
  const auth = useContext(AuthContext);
  return auth;
};
