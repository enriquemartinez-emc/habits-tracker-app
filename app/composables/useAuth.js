export const useAuth = () => {
  const cookie = useCookie("user");
  const user = useState("user", () => cookie.value || null);

  const login = async (email, password) => {
    const { data } = await $fetch("/api/login", {
      method: "POST",
      body: { email, password },
    });

    if (data) {
      user.value = data.value.user;
      cookie.value = data.value.user; // persist in cookie
    }

    return { success: true };
  };

  const logout = async () => {
    user.value = null;
    cookie.value = null;
  };

  return { user, login, logout };
};
