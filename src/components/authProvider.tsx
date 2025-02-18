// src/authProvider.ts
const authProvider = {
    login: async ({ username, password }: { username: string; password: string }) => {
      if (username === "admin" && password === "password") {
        localStorage.setItem("auth", "true"); // Store authentication state
        return Promise.resolve();
      }
      return Promise.reject(new Error("Invalid credentials"));
    },
    logout: () => {
      localStorage.removeItem("auth");
      return Promise.resolve();
    },
    checkAuth: () => {
      return localStorage.getItem("auth") ? Promise.resolve() : Promise.reject();
    },
    checkError: () => Promise.resolve(),
    getPermissions: () => Promise.resolve(),
  };
  
  export default authProvider;
  