import { apiPost, apiGet } from "@/components/common/request";
import { useToast } from "@/components/ui/use-toast";
import { error } from "console";

interface UseAssetHook {
  getEmployeeAsset: () => Promise<EmployeeAsset[] | undefined>;
  assignAsset: (data: any) => Promise<boolean>;
}

  type EmployeeAsset = {
    employeeAssetId: number,
    employeeId: number,
    employeeName: string,
    itemId: number,
    itemName: string,
    assignedDate: string,
    returnDate: string
  }

export const useAsset = (): UseAssetHook => {
  const { toast } = useToast();

  const getEmployeeAsset = async (): Promise<EmployeeAsset[] | undefined> => {
    try {
      const { response }: { response: EmployeeAsset[] } = await apiGet("/EmployeeAsset/all");

      //console.log(response, "GetEmployeeAsset");
      return response;
      
    } catch (error) {
      toast({
        variant: "error",
        description: "Error on Get Employee Asset.",
      });
      return undefined;
    }
  };

  const assignAsset = async (payload: any): Promise<boolean> => {
    try {
     const response: Response = await apiPost("/EmployeeAsset/assign", payload);
      //console.log(response,"response")

      toast({
        variant: "success",
        description: "Successfully asset assigned.",
      });

      return true;

    } catch (error) {
        toast({
            variant: "error",
            description: "Error on assigning asset! Try again.",
          });
      return false;
    }
  };

  return {
    getEmployeeAsset,
    assignAsset,
  };
  
};

