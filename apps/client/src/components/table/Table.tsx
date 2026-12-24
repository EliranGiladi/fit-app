import { flexRender, getCoreRowModel, getPaginationRowModel, useReactTable, type ColumnDef, type PaginationState } from "@tanstack/react-table";
import { useState } from "react"
import TablePagination from "./TablePagination";
import './tableStyle.scss'

interface IProps<T> {
  data: T[],
  columns: ColumnDef<T>[],
  defaultColumn: Partial<ColumnDef<T>>
  pageSize: number
}

const Table = <T,>({ data, columns, defaultColumn, pageSize }: IProps<T>) => {

  const [columnSizing, setColumnSizing] = useState<Record<string, number>>({});
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize
  });

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    state: {
      columnSizing,
      pagination
    },
    defaultColumn,
    columnResizeMode: 'onChange',
    enableColumnResizing: true,
    onColumnSizingChange: setColumnSizing,
    onPaginationChange: setPagination
  })

  return (
    <div className='table-wrapper'>
      <table style={{ width: table.getTotalSize() }}>
        <thead>
          {table.getHeaderGroups().map((headerGroup) =>
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) =>
                <th style={{ width: header.getSize() }} key={header.id}>
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                  <div className='resizer' onMouseDown={header.getResizeHandler()} onTouchStart={header.getResizeHandler()} />
                </th>
              )}
            </tr>
          )}
        </thead>

        <tbody>
          {table.getRowModel().rows.map(row =>
            <tr key={row.id}>{row.getVisibleCells().map(cell =>
              <td style={{ width: cell.column.getSize() }} key={cell.id}>
                {flexRender(
                  cell.column.columnDef.cell,
                  cell.getContext())}
              </td>
            )}
            </tr>
          )}
        </tbody>

      </table>

      <TablePagination table={table} />

    </div>
  )
}

export default Table
