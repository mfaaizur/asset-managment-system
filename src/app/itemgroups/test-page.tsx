import { columns, itemGroup } from "./table/test-columns";
import { DataTable } from "./table/test-datatable";

// Sample data with nested transactions
async function getData(): Promise<itemGroup[]> {
  return [
    {
      "itemGroupId": 1,
      "groupName": "Electronics",
      "subGroups": [
        {
          "itemGroupId": 8,
          "groupName": "Printers",
          "subGroups": []
        },
        {
          "itemGroupId": 9,
          "groupName": "Laptop",
          "subGroups": []
        },
        {
          "itemGroupId": 15,
          "groupName": "PC",
          "subGroups": []
        },
        {
          "itemGroupId": 17,
          "groupName": "Server",
          "subGroups": []
        }
      ]
    },
    {
      "itemGroupId": 5,
      "groupName": "Furniture",
      "subGroups": [
        {
          "itemGroupId": 7,
          "groupName": "Tables",
          "subGroups": []
        }
      ]
    },
    {
      "itemGroupId": 6,
      "groupName": "Vehicles",
      "subGroups": []
    },
    {
      "itemGroupId": 10,
      "groupName": "string",
      "subGroups": []
    },
    {
      "itemGroupId": 11,
      "groupName": "TestGroup",
      "subGroups": [
        {
          "itemGroupId": 12,
          "groupName": "MyGroup",
          "subGroups": []
        },
        {
          "itemGroupId": 13,
          "groupName": "MyGroup2",
          "subGroups": [
            {
              "itemGroupId": 14,
              "groupName": "MyGroup2.1",
              "subGroups": []
            }
          ]
        }
      ]
    },
    {
      "itemGroupId": 16,
      "groupName": "Stationery",
      "subGroups": []
    }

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