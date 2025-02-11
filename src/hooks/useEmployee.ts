import { apiPost, apiGet } from "@/components/common/request";
import { useToast } from "@/components/ui/use-toast";

interface UseEmployeeHook {
  addEmployee: (data: any) => Promise<boolean>;
  getEmployee: () => Promise<employee>;
}

type employee = {
    employeeId: number;
    name: string;
    departmentId: number;
    managerId: number;
  };

export const useEmployee = (): UseEmployeeHook => {
  const { toast } = useToast();

  const addEmployee = async (payload: any): Promise<boolean> => {
    try {
     const response: Response = await apiPost("/Employee/add", payload);
      //console.log(response,"response")

      return true;

    } catch (error) {
        toast({
            variant: "error",
            description: "Error on add Employee! Try again.",
          });
      return false;
    }
  };

  const getEmployee = async (): Promise<employee> => {
    try {
      const { response }: { response: employee } = await apiGet("/Employee/all");
      //console.log(response, "employeeresponse");

      return response;
    } catch (error) {
      toast({
        variant: "error",
        description: "Error on Get Employee.",
      });
      return undefined as unknown as employee;
    }
  };

  return {
    addEmployee,
    getEmployee
  };
  
};

