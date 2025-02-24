import { columns, Payment } from "./table/test-columns";
import { DataTable } from "./table/test-datatable";

// Sample data with descriptions
async function getData(): Promise<Payment[]> {
  return [
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "m@example.com",
      description: "Payment for monthly subscription.",
    },
    {
      id: "489e1d42",
      amount: 125,
      status: "success",
      email: "jane@example.com",
      description: "One-time purchase of premium features.",
    },
    {
      id: "a8f3k9p1",
      amount: 50,
      status: "failed",
      email: "bob@example.com",
      description: "Attempted payment for gift card - card declined.",
    },
  ];
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  );
}