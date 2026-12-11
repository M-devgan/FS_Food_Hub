import { useEffect } from "react";
import { useAuth } from "@clerk/react";

export default function UserSync() {
  const { isLoaded, isSignedIn, getToken, userId } = useAuth();

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;

    const syncUser = async () => {
      try {
        const token = await getToken();

        if (!token) return;

        const response = await fetch(
          "http://localhost:3000/api/users/me",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to synchronize user");
        }

        const user = await response.json();

        console.log("User synchronized successfully:", user.id);
      } catch (error) {
        console.error("User synchronization failed:", error);
      }
    };

    void syncUser();
  }, [isLoaded, isSignedIn, getToken, userId]);

  return null;
}