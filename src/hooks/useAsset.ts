import { apiPost, apiGet, apiPut } from "@/components/common/request";
import { useToast } from "@/components/ui/use-toast";
import { error } from "console";

interface UseAssetHook {
  getEmployeeAsset: () => Promise<EmployeeAsset[] | undefined>;
  getActiveAsset: () => Promise<ActiveAsset[] | undefined>;
  getItemHistory: (data: any) => Promise<ItemHistory | undefined>;
  assignAsset: (data: any) => Promise<boolean>;
  returnAsset: (data: any) => Promise<boolean>;
}

  type EmployeeAsset = {
    assetId: number,
    employeeId: number,
    employeeName: string,
    itemId: number,
    itemName: string,
    assignedDate: string,
    returnDate: string
  }

  type ActiveAsset = {
    assetId: number,
    employeeName: string,
    itemName: string,
    assignedDate: string
  }

  type ItemHistory = {
    itemId: number,
    itemName: string,
    itemCode: string,
    itemGroupName: string,
    employeeAsset:{assetId: number, employeeId:number, employeeName:string, department:string, assignedDate: string, returnDate:string, status:string } []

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

  const getActiveAsset = async (): Promise<ActiveAsset[] | undefined> => {
    try {
      const { response }: { response: ActiveAsset[] } = await apiGet("/EmployeeAsset/active-assets");

      //console.log(response, "GetActiveAsset");
      return response;
      
    } catch (error) {
      toast({
        variant: "error",
        description: "Error on Get Active Asset.",
      });
      return undefined;
    }
  };

  const getItemHistory = async (itemId : string): Promise<ItemHistory | undefined> => {
    try {
      const { response }: { response: ItemHistory } = await apiGet(`/EmployeeAsset/${itemId}/history`);

      //console.log(response, "GetItemHistory");
      return response;
      
    } catch (error) {
      toast({
        variant: "error",
        description: "Error on Get Item History.",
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

  const returnAsset = async (assetId: string): Promise<boolean> => {
    try {
        const response: Response = await apiPut(`/EmployeeAsset/return/${assetId}`);
      //console.log(response,"PUTresponse")

      toast({
        variant: "success",
        description: "Successfully asset reterned.",
      });

      return true;

    } catch (error) {
        toast({
            variant: "error",
            description: "Error on asset retern! Try again.",
          });
      return false;
    }
  };


  return {
    getEmployeeAsset,
    getActiveAsset,
    getItemHistory,
    assignAsset,
    returnAsset,
  };
  
};

