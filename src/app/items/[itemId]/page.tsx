export default async function Item({ params }: { params: { itemId: string } }) {
    const { itemId } = await params;
    return <h1>Item Code: {itemId}</h1>;
  }