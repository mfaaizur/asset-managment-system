import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/Button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { useEffect, useState } from "react";
import { useEmployee } from "@/hooks/useEmployee";
import { useItem } from "@/hooks/useItem";

// Define the form schema
const FormSchema = z.object({
  employeeId: z.number().min(1, {
    message: "Employee name is required!",
  }),

  itemId: z.number().min(1, {
    message: "Item is required!",
  }),
  
});
 
// Define the payload interface
interface AssignAssetPayload {
  employeeId: number;
  itemId: number;
}

interface employee {
  employeeId: number;
  name: string;
  departmentId: number;
  managerId: number;
  managerName: string;
};

interface Item  {
    itemId: number;
    itemName: string;
    itemGroupId: number;
    itemCode: string;
    qrCode: string;
    itemGroupName: string;
}

export default function AssignAssetModal({ onSubmit, open, onClose }: { onSubmit: (data: AssignAssetPayload) => void, open: boolean, onClose: () => void }) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      employeeId: 0,
      itemId: 0,
    },
  });
   
  //set manager dropdown
  const [Employees, setEmployees] = useState<any>([]);
  const { getEmployee } = useEmployee();
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
         const data : employee[] | undefined = await getEmployee();

        //console.log(data,'EmployeeData');
        setEmployees(data || []);
      
      } catch (error) {
        setEmployees([]);
      }
    };

    fetchEmployees();
  }, []);

  //set item dropdwon
  const[Items, setItems] = useState<any>([]);
  const { getUnassignedItems } = useItem();
  useEffect(() => {
    const fetchItems = async () => {
      try {
         const data: Item[] | undefined = await getUnassignedItems();

        //console.log(data,'UnassignItemData');
        setItems(data || []);

      } catch (error) {
        setItems([]);
      }
    };

    fetchItems();
  }, []);

  const handleClose = () => {
    form.reset();
    onClose();
  };
  
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Allocate Asset</DialogTitle>
          <DialogDescription hidden>Allocate Asset</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">

          <FormField
              control={form.control}
              name="employeeId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Employee Name</FormLabel>
                  <Select onValueChange={(value) => field.onChange(Number(value))} value={field?.value?.toString()}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a Employee" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Employees.map((Employee: { employeeId: number; name: string; }) => (
                        <SelectItem key={Employee.employeeId} value={Employee.employeeId.toString()}>
                          {Employee.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="itemId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Item</FormLabel>
                  <Select onValueChange={(value) => field.onChange(Number(value))} value={field.value.toString()}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a item" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Items.map((item:{itemId:number, itemName:string }) => (
                        <SelectItem key={item.itemId} value={item.itemId.toString()}>
                          {item.itemName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          
            <Button type="submit">Submit</Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}