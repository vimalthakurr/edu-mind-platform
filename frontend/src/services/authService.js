import api, { unwrap, shouldUseDemoFallback } from "./api";
import { demoUser } from "../data/demoData";

const buildDemoAuth = (values = {}) => ({
  user: {
    ...demoUser,
    name: values.name || demoUser.name,
    email: values.email || demoUser.email
  },
  token: `demo-token-${Date.now()}`
});

export const loginUser = async (values) => {
  try {
    const data = unwrap(await api.post("/auth/login", values));
    localStorage.setItem("edu_mind_token", data.token);
    localStorage.setItem("edu_mind_user", JSON.stringify(data.user));
    return data;
  } catch (error) {
    if (!shouldUseDemoFallback(error)) {
      throw error;
    }

    const demoAuth = buildDemoAuth(values);
    localStorage.setItem("edu_mind_token", demoAuth.token);
    localStorage.setItem("edu_mind_user", JSON.stringify(demoAuth.user));
    return demoAuth;
  }
};

export const signupUser = async (values) => {
  try {
    const data = unwrap(await api.post("/auth/signup", values));
    localStorage.setItem("edu_mind_token", data.token);
    localStorage.setItem("edu_mind_user", JSON.stringify(data.user));
    return data;
  } catch (error) {
    if (!shouldUseDemoFallback(error)) {
      throw error;
    }

    const demoAuth = buildDemoAuth(values);
    localStorage.setItem("edu_mind_token", demoAuth.token);
    localStorage.setItem("edu_mind_user", JSON.stringify(demoAuth.user));
    return demoAuth;
  }
};

export const logoutUser = () => {
  localStorage.removeItem("edu_mind_token");
  localStorage.removeItem("edu_mind_user");
};
