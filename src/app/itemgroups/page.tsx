import { columns, Payment } from "./table/test-columns";
import { DataTable } from "./table/test-datatable";

// Sample data with nested transactions
async function getData(): Promise<Payment[]> {
  return [
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "m@example.com",
      transactions: [
        { transactionId: "t1", date: "2025-02-20", amount: 50, type: "credit" },
        { transactionId: "t2", date: "2025-02-21", amount: 50, type: "debit" },
      ],
    },
    {
      id: "489e1d42",
      amount: 125,
      status: "success",
      email: "jane@example.com",
      transactions: [
        { transactionId: "t3", date: "2025-02-22", amount: 125, type: "credit" },
      ],
    },
    {
      id: "a8f3k9p1",
      amount: 50,
      status: "failed",
      email: "bob@example.com",
      transactions: [
        { transactionId: "t4", date: "2025-02-23", amount: 50, type: "debit" },
      ],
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