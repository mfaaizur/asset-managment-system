import { apiPost, apiGet } from "@/components/common/request";
import { useToast } from "@/components/ui/use-toast";

interface UseItemGroupHook {
  addItemGroup: (data: any) => Promise<boolean>;
  getItemGroup: () => Promise<ItemGroup[] | undefined>;
}

  type ItemGroup = {
        "itemGroupId": number;
        "groupName": string;
        "subGroupId": number;
        "subGroup": [];
        "inverseSubGroup": [];
        "items": []
  }

export const useItemGroup = (): UseItemGroupHook => {
  const { toast } = useToast();

  const addItemGroup = async (payload: any): Promise<boolean> => {
    try {
     const response: Response = await apiPost("/ItemGroup/add", payload);
      //console.log(response,"response")
      
      toast({
        variant: "success",
        description: "Item Group successfully added.",
      });

      return true;

    } catch (error) {
        toast({
            variant: "error",
            description: "Error on adding Item Group! Try again.",
          });
      return false;
    }
  };

  const getItemGroup = async (): Promise<ItemGroup[] | undefined> => {
    try {
      const { response }: { response: ItemGroup[] } = await apiGet("/ItemGroup/all");
      
      //console.log(response, "GetItemGroupResponse");
      return response;

    } catch (error) {
      toast({
        variant: "error",
        description: "Error on Get Item Group.",
      });
      return undefined;
    }
  };

  return {
    addItemGroup,
    getItemGroup,
  };
  
};

