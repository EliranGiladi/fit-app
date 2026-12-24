import type { Table } from "@tanstack/react-table";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io"
import { TABLE_PAGINATION_CONSTANTS } from "../../constants/tablePaginationConstants";
import './tableStyle.scss'

type Props<T> = {
    table: Table<T>;
};

const TablePagination = <T,>({ table }: Props<T>) => {
    return (
        <>
            <span>
                {TABLE_PAGINATION_CONSTANTS.page}
                {table.getState().pagination.pageIndex + 1}
                {TABLE_PAGINATION_CONSTANTS.of}
                {table.getPageCount()}
            </span>
            <div>
                <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
                    <IoIosArrowBack />
                </button>
                <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
                    <IoIosArrowForward />
                </button>
            </div>
        </>
    )
}

export default TablePagination
