"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/Alert";
import { Package, MapPin, Clock, Filter, List, FileCode } from "lucide-react";
import { useAsset } from "@/hooks/useAsset";

interface TrackingData {
    itemId: number,
    itemName: string,
    itemCode: string,
    itemGroupName: string,
    employeeAsset:{assetId: number, employeeId:number, employeeName:string, department:string, assignedDate: string, returnDate:string, status:string } []
}

export default function TrackingPage() {
  const { getItemHistory } = useAsset();
  const { itemId } = useParams();
  const [tracking, setTracking] = useState<TrackingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTracking = async () => {
        try {
            setLoading(true);
            const data = await getItemHistory(itemId);
            //console.log(data, "ItemHistoryResponse");
            
            setTracking(data || null);
            
            } catch (error) {
                setTracking(null);
                setError(error instanceof Error ? error.message : "An error occurred");
            } finally {
                setLoading(false);
            }
    };

    if (itemId) fetchTracking();
  }, [itemId]);
  
  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <Skeleton className="h-8 w-1/4 mb-4" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  if (error || !tracking) {
    return (
      <div className="container mx-auto p-6">
        <Alert variant="destructive">
          <AlertDescription>{error || "Tracking information not found"}</AlertDescription>
        </Alert>
      </div>
    );
  }

  const stringToDate = (dateString: string | null) => {

    if (dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });

    } else { return null }

  }

  return (
    <div className="container mx-auto p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Tracking Item #{tracking.itemId}</CardTitle>
            {/* <Badge variant={tracking.status === "Delivered" ? "default" : "secondary"}>
              {tracking.status}
            </Badge> */}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Current Status */}
          <div className="grid gap-4 sm:grid-cols-1">
            <div className="flex items-center gap-2">
              <List className="h-4 w-4" />
              <span>Item Name: {tracking.itemName}</span>
            </div>
            <div className="flex items-center gap-2">
              <FileCode className="h-4 w-4" />
              <span>Item Code: {tracking.itemCode}</span>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <span>item Group: {tracking.itemGroupName}</span>
            </div>
          </div>

          {/* History */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Tracking History</h3>
            <div className="space-y-4">
              {tracking.employeeAsset.map((event, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Package className="h-4 w-4 mt-1" />
                  <div>
                    <p className="text-sm text-muted-foreground">Asset Id: {event.assetId}</p>
                    <p className="text-sm text-muted-foreground">Employee Id: {event.employeeId}</p>
                    <p className="text-sm text-muted-foreground">Employee Name: {event.employeeName}</p>
                    <p className="text-sm text-muted-foreground">Department: {event.department}</p>
                    <p className="text-sm text-muted-foreground">Assigned Date: {stringToDate(event.assignedDate)}</p>
                    <p className="text-sm text-muted-foreground">Return Date: {stringToDate(event.returnDate)}</p>
                    <p className="font-medium">Status: {event.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}