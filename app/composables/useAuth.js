export const useAuth = () => {
  const user = useState("user", () => null);

  const login = async (email, password) => {
    const { data, error } = await useFetch("/api/login", {
      method: "POST",
      body: { email, password },
    });
    if (data.value) user.value = data.value.user;
    return { error };
  };

  const logout = async () => {
    user.value = null;
  };

  return { user, login, logout };
};
