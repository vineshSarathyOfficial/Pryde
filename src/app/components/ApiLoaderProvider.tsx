"use client";

import { useEffect } from "react";
import axios from "axios";
import { useApiLoaderStore } from "../store/useApiLoaderStore";

const shouldTrackRequest = (requestUrl?: string) => {
  if (!requestUrl) {
    return false;
  }

  return requestUrl.includes("/api/");
};

const ApiLoaderProvider = () => {
  const { startRequest, finishRequest, forceHide } = useApiLoaderStore();

  useEffect(() => {
    const originalFetch = window.fetch;

    window.fetch = async (...args) => {
      const requestInfo = args[0];
      const requestUrl =
        typeof requestInfo === "string"
          ? requestInfo
          : requestInfo instanceof URL
            ? requestInfo.toString()
            : requestInfo.url;

      const shouldTrack = shouldTrackRequest(requestUrl);

      if (shouldTrack) {
        startRequest();
      }

      try {
        return await originalFetch(...args);
      } finally {
        if (shouldTrack) {
          finishRequest();
        }
      }
    };

    const axiosRequestInterceptor = axios.interceptors.request.use(
      (config) => {
        if (shouldTrackRequest(config.url)) {
          startRequest();
          (config as any)._trackApiLoader = true;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      },
    );

    const axiosResponseInterceptor = axios.interceptors.response.use(
      (response) => {
        if ((response.config as any)._trackApiLoader) {
          finishRequest();
        }
        return response;
      },
      (error) => {
        if (error?.config?._trackApiLoader) {
          finishRequest();
        }
        return Promise.reject(error);
      },
    );

    return () => {
      window.fetch = originalFetch;
      axios.interceptors.request.eject(axiosRequestInterceptor);
      axios.interceptors.response.eject(axiosResponseInterceptor);
      forceHide();
    };
  }, [finishRequest, forceHide, startRequest]);

  return null;
};

export default ApiLoaderProvider;
