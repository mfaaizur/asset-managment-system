import Spinner from './spinner';

export default function Table(props: { 
  columns: { label: string, field: string }[], 
  rows?: { [key: string]: any }[],
  isLoading?: boolean
}) {
  const { isLoading = false, columns, rows } = props;

  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            {columns.map((column) => (
              <th key={column.field} scope="col" className="px-6 py-3">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr className="bg-white dark:bg-gray-800">
              <td scope="row" colSpan={columns.length} className="px-6 py-4">
                <Spinner label="Fetching data..." />
              </td>
            </tr>
          ) : (!rows || rows.length === 0) ? (
            <tr className="bg-white dark:bg-gray-800">
              <td scope="row" colSpan={columns.length} className="px-6 py-8 text-center">
                No data provided.
              </td>
            </tr>
          ) : rows.map((row, key) => (
            <tr key={String(key)} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
              {columns.map((column) => (
                <td key={column.field} scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                  {row[column.field]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};