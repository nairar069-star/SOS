import { useLocalStorage } from "./useLocalStorage";

export function useAuth() {
  const [users, setUsers] = useLocalStorage("sos-users", []);

  const [session, setSession] = useLocalStorage("sos-session", null);

  const signup = (email, password) => {
    if (!email || !password) return {ok: false, error: "Email and password are required"};
    
    if(users.some((u) => u.email === email))
      return {ok: false, error:"Email is already registered"};

    setUsers([...users, { email, password, username: "" }]);
    return {ok:true };
  };

  const login = (email, password) => {
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) return { ok:false, error:"Email or password wrong"};

    setSession({ email: user.mail, username: user.username});
    return { ok:true };
  };

  const setUsername = (username) => {
    setUsers(users.map((u) => (u.email === session.email ? { ...u, username } : u)));
    setSession({ ...session, username });
  };

  const logout = () => setSession(null);

  return { session, signup, login, setUsername, logout};
}