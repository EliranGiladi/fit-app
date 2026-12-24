import type { Table } from "@tanstack/react-table";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io"
import { useLanguage } from "../../context/LanguageContext";
import './tableStyle.scss'

type Props<T> = {
    table: Table<T>;
};

const TablePagination = <T,>({ table }: Props<T>) => {
    const { t } = useLanguage();

    return (
        <>
            <span>
                {t.tablePagination.page}
                {table.getState().pagination.pageIndex + 1}
                {t.tablePagination.of}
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
