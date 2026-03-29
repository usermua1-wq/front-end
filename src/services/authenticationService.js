import { removeToken, getToken } from "./localStorageService";

export const logOut = async () => {
  try {
    const token = getToken();
    const response = await fetch("http://localhost:8080/identity/auth/logout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        token: token
      })
    });
    
    if (response.ok) {
      removeToken();
    }
  } catch (error) {
    console.error("Logout failed:", error);
    removeToken();
  }
};
