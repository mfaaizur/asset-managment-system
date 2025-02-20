import { apiPost, apiGet } from "@/components/common/request";
import { useToast } from "@/components/ui/use-toast";

interface UseDepartmentHook {
  addDepartment: (data: any) => Promise<boolean>;
  getDepartment: () => Promise<department[] | undefined>;
}

type department = {
    departmentId: number;
    departmentName: string;
    employees: [];
  };


export const useDepartment = (): UseDepartmentHook => {
  const { toast } = useToast();

  const addDepartment = async (payload: any): Promise<boolean> => {
    try {
     const response: Response = await apiPost("/Department/add", payload);
      //console.log(response,"response")
      
      toast({
        variant: "success",
        description: "Department successfully added.",
      });

      return true;

    } catch (error) {
        toast({
            variant: "error",
            description: "Error on adding Department! Try again.",
          });
      return false;
    }
  };

  const getDepartment = async (): Promise<department[] | undefined> => {
    try {
      const { response }: { response: department[] } = await apiGet("/Department/all");
      
      //console.log(response, "GetDepartmentResponse");
      return response;

    } catch (error) {
      toast({
        variant: "error",
        description: "Error on Get Department.",
      });
      return undefined;
    }
  };

  return {
    addDepartment,
    getDepartment,
  };
  
};

