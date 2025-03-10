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
import { useItemGroup } from "@/hooks/useItemGroup";
import { AdvancedSelect } from "./MultiLevelSelect";

// Define the form schema
const FormSchema = z.object({
  itemName: z.string().min(1, {
    message: "Name is required!",
  }),

  itemGroupId: z.number().min(1, {
    message: "Item Group is required!",
  }),

});
 
// Define the payload interface
interface AddItemPayload {
  itemName: string;
  itemGroupId: number;
}

interface ItemGroups {
  itemGroupId: number; 
  groupName: string;
  subGroups: [];
}

export default function AddItemModal({ onSubmit, open, onClose }: { onSubmit: (data: AddItemPayload) => void, open: boolean, onClose: () => void }) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      itemName: "",
      itemGroupId: 0,
    },
  });
   
  //set Item Groups dropdown
  const [ItemGroups, setItemGroups] = useState<any>([]);
  const { getItemGroup } = useItemGroup();
  useEffect(() => {
    const fetchGroup = async () => {
      try {
         const data : ItemGroups[] | undefined = await getItemGroup();

        //console.log(data,'ItemGroups');
        setItemGroups(data || []);
      
      } catch (error) {
        setItemGroups([]);
      }
    };

    fetchGroup();
  }, []);

  const handleClose = () => {
    form.reset();
    onClose();
  };
  
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
    {/* <Dialog open={open} onOpenChange={onClose}> */}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Item</DialogTitle>
          <DialogDescription hidden>Add New Item</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
            {/* Name Field */}
            <FormField
              control={form.control}
              name="itemName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
 
            {/* <FormField
              control={form.control}
              name="itemGroupId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Item Group</FormLabel>
                  <Select onValueChange={(value) => field.onChange(Number(value))} value={field?.value?.toString()}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a Group" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {ItemGroups.map((ItemGroup: { itemGroupId: number; groupName: string; }) => (
                        <SelectItem key={ItemGroup.itemGroupId} value={ItemGroup.itemGroupId.toString()}>
                          {ItemGroup.groupName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            /> */}

            <FormField
                control={form.control}
                name="itemGroupId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Item Group</FormLabel>
                    <FormControl>
                      <AdvancedSelect
                        items={ItemGroups}
                        placeholder="Select a Group"
                        onValueChange={(value) => field.onChange(Number(value))}
                      />
                    </FormControl>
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