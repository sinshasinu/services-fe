import type { ReactNode } from "react";

import Card from "./Card";

export interface TableColumn<T> {
  key: string;
  title: string;
  render: (item: T) => ReactNode;
}

export default function DataTable<T>({
  columns,
  data,
  emptyText,
}: {
  columns: TableColumn<T>[];
  data: T[];
  emptyText: string;
}) {
  return (
    <Card className="overflow-hidden">
      {data.length === 0 ? (
        <div className="p-6 text-sm text-slate-500">{emptyText}</div>
      ) : (
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="px-5 py-4">
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((item, index) => (
              <tr key={index}>
                {columns.map((column) => (
                  <td key={column.key} className="px-5 py-4">
                    {column.render(item)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Card>
  );
}
