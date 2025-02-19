import { TableCell, TableRow } from "@/components/ui/table";

export default function LinksVisitors({linkId}: {linkId: string}) {
  const visitors = 
  [
    {id:"www.google.com", name:"User1", totalDuration:"1 min" },
    {id:"www.microsoft.com", name:"User2", totalDuration:"2 mins" }
  ] 

  return (
    <>
      {visitors ? ( 
        visitors.map((visitor) => (
          <TableRow key={visitor.id}>
            <TableCell>{visitor.name}</TableCell>
            <TableCell>{visitor.totalDuration}</TableCell>
          </TableRow>
        ))
      ) : null}
    </>
  );
}
