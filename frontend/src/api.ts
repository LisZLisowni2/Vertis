import ky, { HTTPError } from "ky";

export const api = ky.create({
  baseUrl: "http://localhost:8080/api/",
  timeout: 15_000,
  credentials: "include",
  hooks: {
    beforeRequest: [
      ({ request }) => {
        const token = localStorage.getItem("token");
        if (token) {
          request.headers.set("Authorization", `Bearer ${token}`);
        }
      },
    ],
    beforeError: [
      async ({ error }) => {
        if (error instanceof HTTPError) {
          const body = await error.response
            .clone()
            .json()
            .catch(() => ({}));
          error.message = body.message ?? `HTTP ${error.response.status}`;
          error.data = body;
        }

        return error;
      },
    ],
  },
});
