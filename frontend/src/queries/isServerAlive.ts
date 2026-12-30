import { queryOptions } from "@tanstack/react-query";
import { api } from "@/api";

interface IHealthy {
  healthy: boolean;
}

export const isServerAliveQuery = queryOptions({
  queryKey: ["is_server_alive"],
  queryFn: async (): Promise<boolean> => {
    try {
      const response: IHealthy = await api
        .get("health")
        .json();
      return response.healthy ?? false;
    } catch {
      return false;
    }
  },
});
