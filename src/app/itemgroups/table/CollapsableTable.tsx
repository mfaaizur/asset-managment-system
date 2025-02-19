// components/links-table.tsx
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
  } from "@/components/ui/table";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

import LinksVisitors from "./links-visitors"
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

  export default function LinksTable() {
    
    const links = 
    [
        {id:"www.google.com", name:"Google", viewCount:"11"},
        {id:"www.microsoft.com", name:"Microsoft", viewCount:"22"}
    ] 
  
    return (
      <div className="w-full sm:p-4">
        <h2 className="p-4">All links</h2>
        <div className="rounded-md sm:border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-medium">Name</TableHead>
                <TableHead className="font-medium">Link</TableHead>
                <TableHead className="font-medium">Views</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {links ? (
                links.map((link) => (
                  <Collapsible key={link.id} asChild>
                    <>
                      <TableRow>
                        
                        <TableCell>{link.name}</TableCell>
                        <TableCell>{link.id}</TableCell>
                        <TableCell>{link.viewCount}
                          {/* <CollapsibleTrigger asChild>
                            <div>{link.viewCount}</div>
                          </CollapsibleTrigger> */}
                          <CollapsibleTrigger>
                          <div>
                            <Button variant="ghost">
                                <ChevronDown className="h-4 w-4" />
                            </Button>
                          </div>
                          </CollapsibleTrigger>
                        </TableCell>

                      </TableRow>

                      <CollapsibleContent asChild>
                        <LinksVisitors linkId={link.id} />
                      </CollapsibleContent>

                    </>
                  </Collapsible>
                ))
              ) : null}
            </TableBody>
          </Table>
        </div>
      </div>
    );
  }