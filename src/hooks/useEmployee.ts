import { apiPost, apiGet } from "@/components/common/request";
import { useToast } from "@/components/ui/use-toast";
import { error } from "console";

interface UseEmployeeHook {
  addEmployee: (data: any) => Promise<boolean>;
  getEmployee: () => Promise<employee[] | undefined>;
  getManager: () => Promise<employee[] | undefined>;
}

type employee = {
    employeeId: number;
    name: string;
    departmentId: number;
    managerId: number;
    managerName: string;
  };

export const useEmployee = (): UseEmployeeHook => {
  const { toast } = useToast();

  const addEmployee = async (payload: any): Promise<boolean> => {
    try {
     const response: Response = await apiPost("/Employee/add", payload);
      //console.log(response,"response")

      toast({
        variant: "success",
        description: "Employee successfully added.",
      });

      return true;

    } catch (error) {
        toast({
            variant: "error",
            description: "Error on adding Employee! Try again.",
          });
      return false;
    }
  };

  const getEmployee = async (): Promise<employee[] | undefined> => {
    try {
      const { response }: { response: employee[] } = await apiGet("/Employee/all");

      //console.log(response, "GetemployeeResponse");
      return response;
      
    } catch (error) {
      toast({
        variant: "error",
        description: "Error on Get Employee.",
      });
      return undefined;
    }
  };

 const getManager = async () : Promise<employee[] | undefined> => {
    try {
      const { response }: { response: employee[] } = await apiGet("/Employee/managers");

     //console.log(response, "GetManangerResponse");
      return response;

    } catch (error) {

      toast({
        variant: "error",
        description: "Error on Get manager.",
      });
      return undefined;
    }

  };

  return {
    addEmployee,
    getEmployee,
    getManager,
  };
  
};

