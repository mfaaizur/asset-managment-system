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

// Define the form schema
const FormSchema = z.object({
  groupName: z.string().min(1, {
    message: "Name is required!",
  }),
  subGroupId: z.number().optional(),
});
 
// Define the payload interface
interface AddItemGroupPayload {
  groupName: string;
  subGroupId?: number;
}

interface ItemGroup {
  itemGroupId: number; 
  groupName: string;
  subGroups: [];
}

export default function AddItemGroupModal({ onSubmit, open, onClose }: { onSubmit: (data: AddItemGroupPayload) => void, open: boolean, onClose: () => void }) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      groupName: "",
      subGroupId: 0,
    },
  });
   
  //set manager dropdown
  const [SubGroups, setSubGroups] = useState<any>([]);
  const { getItemGroup } = useItemGroup();
  useEffect(() => {
    const fetchGroup = async () => {
      try {
         const data : ItemGroup[] | undefined = await getItemGroup();

        //console.log(data,'SubgroupData');
        setSubGroups(data || []);
      
      } catch (error) {
        setSubGroups([]);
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
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Item Group</DialogTitle>
          <DialogDescription hidden>Add New Item Group</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
            {/* Name Field */}
            <FormField
              control={form.control}
              name="groupName"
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
 
            <FormField
              control={form.control}
              name="subGroupId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sub Group</FormLabel>
                  <Select onValueChange={(value) => field.onChange(Number(value))} value={field?.value?.toString()}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a Sub Group" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {SubGroups.map((SubGroup: { itemGroupId: number; groupName: string; }) => (
                        <SelectItem key={SubGroup.itemGroupId} value={SubGroup.itemGroupId.toString()}>
                          {SubGroup.groupName}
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