import { useQuery } from "@tanstack/react-query";
import { getAuthUser } from "../../services/apiAuth.js";

export function useUser() {
  const { isLoading, data: user } = useQuery({
    queryKey: ["user"],
    queryFn: getAuthUser,
  });

  return { isLoading, user, isAuthenticated: user?.role === "authenticated" };
}
