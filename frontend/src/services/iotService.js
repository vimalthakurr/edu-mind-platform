import api, { unwrap } from "./api";
import { demoIotAnalytics } from "../data/demoData";

export const getIotAnalytics = async () => {
  try {
    const data = unwrap(await api.get("/iot/analytics"));
    return {
      analytics: data.analytics || demoIotAnalytics.analytics,
      records: data.records || demoIotAnalytics.records
    };
  } catch {
    return demoIotAnalytics;
  }
};

export const saveIotData = async (payload) => {
  try {
    const data = unwrap(await api.post("/iot", payload));
    return data.record;
  } catch {
    return {
      _id: `iot-local-${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString()
    };
  }
};
