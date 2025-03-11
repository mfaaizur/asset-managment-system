import { apiPost, apiGet } from "@/components/common/request";
import { useToast } from "@/components/ui/use-toast";

interface UseItemHook {
  addItem: (data: any) => Promise<boolean>;
  getItem: () => Promise<Item[] | undefined>;
  getUnassignedItems: () => Promise<Item[] | undefined>;
  printItem: (data: any) => Promise<boolean>;
}

  type Item = {
    "itemId": number;
    "itemName": string;
    "itemGroupId": number;
    "itemCode": string;
    "qrCode": string;
    "itemGroupName": string;
}

export const useItem = (): UseItemHook => {
  const { toast } = useToast();

  const addItem = async (payload: any): Promise<boolean> => {
    try {
     const response: Response = await apiPost("/Item/add", payload);
      //console.log(response,"response")
      
      toast({
        variant: "success",
        description: "Item successfully added.",
      });

      return true;

    } catch (error) {
        toast({
            variant: "error",
            description: "Error on adding Item! Try again.",
          });
      return false;
    }
  };

  const getItem = async (): Promise<Item[] | undefined> => {
    try {
      const { response }: { response: Item[] } = await apiGet("/Item/all");
      
      //console.log(response, "GetItemResponse");
      return response;

    } catch (error) {
      toast({
        variant: "error",
        description: "Error on Get Items.",
      });
      return undefined;
    }
  };

  const getUnassignedItems = async (): Promise<Item[] | undefined> => {
    try {
      const { response }: { response: Item[] } = await apiGet("/Item/unassignedItems");
      
      //console.log(response, "GetgetUnassignedItemsResponse");
      return response;

    } catch (error) {
      toast({
        variant: "error",
        description: "Error on Get Items.",
      });
      return undefined;
    }
  };

  const printItem = async (itemId : number): Promise<boolean> => {
      try {
          const response: Response = await apiPost("/Print/PrintItem", itemId);
          console.log(response,"Print response")
  
        toast({
          variant: "success",
          description: "Print command send to the printer.",
        });
  
        return true;
  
      } catch (error) {
          toast({
              variant: "error",
              description: "Error on printing! Try again.",
            });
        return false;
      }
  };
  

  return {
    addItem,
    getItem,
    getUnassignedItems,
    printItem,
  };
  
};

