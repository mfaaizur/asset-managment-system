import { apiPost } from "@/components/common/request";
import { useToast } from "@/components/ui/use-toast";

interface UseLoginHook {
  login: (data: loginPayload) => Promise<boolean>;
}

interface loginPayload {
  userName: string;
  password: string;
}

export const useLogin = (): UseLoginHook => {
  const { toast } = useToast();

  const login = async (payload: loginPayload): Promise<boolean> => {
    try {
      await apiPost("/Users/SignIn", payload);

      return true;
    } catch (error) {
        toast({
            variant: "error",
            description: "Invalid username or password.",
          });
      return false;
    }
  };

  return {
    login,
  };
};
