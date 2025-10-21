// composables/useAuth.ts
export const useAuth = () => {
  const user = useState("user", () => useCookie("user").value || null);
  const cookie = useCookie("user");

  const login = async (email, password) => {
    const { data } = await useFetch("/api/login", {
      method: "POST",
      body: { email, password },
    });
    if (data.value) {
      user.value = data.value.user;
      cookie.value = data.value.user; // persist in cookie
    }
  };

  const logout = async () => {
    user.value = null;
    cookie.value = null;
  };

  return { user, login, logout };
};
