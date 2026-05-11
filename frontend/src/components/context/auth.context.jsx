import { createContext, useState } from "react";

const AuthContext = createContext({
  isAuthenticated: false,
  user: { name: "", email: "" },
  appLoading: true,
  setAuth: () => {},
  setAppLoading: () => {},
});

const AuthWrapper = ({ children }) => {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    user: { name: "", email: "" },
  });
  const [appLoading, setAppLoading] = useState(true);

  return (
    <AuthContext.Provider
      value={{ auth, setAuth, appLoading, setAppLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthWrapper };
