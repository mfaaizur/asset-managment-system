import { apiPost } from "@/components/common/request";
import { useToast } from "@/components/ui/use-toast";
import { setCookie } from '@/lib/cookieManger';
interface UseLoginHook {
  login: (data: loginPayload) => Promise<boolean>;
}

interface loginPayload {
  userName: string;
  password: string;
}

type Response = {
  accessToken: string
  username: string
}

export const useLogin = (): UseLoginHook => {
  const { toast } = useToast();

  const login = async (payload: loginPayload): Promise<boolean> => {
    try {
      console.log('PAYLOAD', payload);
     const response: Response = await apiPost("/Auth/login", payload);

      setCookie('accessToken', response?.accessToken);
      setCookie('user', response?.username);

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
