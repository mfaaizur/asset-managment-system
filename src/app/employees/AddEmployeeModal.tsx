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
import { useDepartment } from "@/hooks/useDepartment";

// Define the form schema
const FormSchema = z.object({
  name: z.string().min(1, {
    message: "Name is required!",
  }),
  departmentId: z.number().min(1, {
    message: "Department is required!",
  }),
  managerId: z.number().optional(),
});
 
// Define the payload interface
interface AddEmployeePayload {
  name: string;
  departmentId: number;
  managerId?: number;
}

interface manager {
  employeeId: number;
  name: string;
  departmentId: number;
  managerId: number;
  managerName: string;
};

interface department {
  departmentId: number;
  departmentName: string;
  employees: [];
};

export default function AddEmployeeModal({ onSubmit, open, onClose }: { onSubmit: (data: AddEmployeePayload) => void, open: boolean, onClose: () => void }) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      name: "",
      departmentId: 0,
      managerId: 0,
    },
  });
   
  //set manager dropdown
  const [Managers, setManagers] = useState<any>([]);
  const { getEmployee } = useEmployee();
  useEffect(() => {
    const fetchManagers = async () => {
      try {
         const data : manager[] | undefined = await getEmployee();

        //console.log(data,'ManagerData');
         setManagers(data || []);
      
      } catch (error) {
        setManagers([]);
      }
    };

    fetchManagers();
  }, []);


  //set department dropdwon
  const[Departments, setDepartments] = useState<any>([]);
  const { getDepartment } = useDepartment();
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
         const data: department[] | undefined = await getDepartment();

        //console.log(data,'DepartmentsData');
         setDepartments(data || []);

      } catch (error) {
        setDepartments([]);
      }
    };

    fetchDepartments();
  }, []);

  const handleClose = () => {
    form.reset();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Employee</DialogTitle>
          <DialogDescription hidden>Add New Employee</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
            {/* Name Field */}
            <FormField
              control={form.control}
              name="name"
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
              name="departmentId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Department</FormLabel>
                  <Select onValueChange={(value) => field.onChange(Number(value))} value={field.value.toString()}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a department" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Departments.map((dept:{departmentId:number, departmentName:string }) => (
                        <SelectItem key={dept.departmentId} value={dept.departmentId.toString()}>
                          {dept.departmentName}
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
              name="managerId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Manager</FormLabel>
                  <Select onValueChange={(value) => field.onChange(Number(value))} value={field?.value?.toString()}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a manager" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Managers.map((manager: { employeeId: number; name: string; }) => (
                        <SelectItem key={manager.employeeId} value={manager.employeeId.toString()}>
                          {manager.name}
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