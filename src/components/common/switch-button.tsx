type ItemType = {
  key: string,
  onClick: React.MouseEventHandler, 
  component: React.ReactNode,
  active?: boolean,
}

export default function SwitchButton({ items }: { items: ItemType[] }) {
  return (
    <div className="inline-flex justify-center" role="group">
      {items.map((item, id) => (
        <button
          key={item.key}
          onClick={item.onClick}
          className={`inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 border border-gray-200 ${id === 0 ? 'rounded-s-lg' : id === items.length - 1 ? 'rounded-e-lg' : ''} hover:bg-gray-100 hover:text-primary ${item.active ? 'bg-gray-200 dark:bg-gray-700' : 'bg-white dark:bg-gray-800'} dark:border-gray-700 dark:text-white dark:hover:bg-gray-700`}
        >
          {item.component}
        </button>
      ))}
    </div>
  );
}