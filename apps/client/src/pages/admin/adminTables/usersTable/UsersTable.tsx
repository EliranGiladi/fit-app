import { useEffect, useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import type { UserOut } from "@fit/types";
import Header from "../../../../layout/header/Header";
import Table from "../../../../components/table/Table";
import { getAllUsers } from "../../../../api/users";
import { USERS_TABLE_CONSTANTS } from "../../../../constants/usersTableConstants";
import './usersTableStyle.scss'

const UsersTable = () => {

    const [users, setUsers] = useState<UserOut[]>([]);

    const COLUMNS = useMemo<ColumnDef<UserOut>[]>(
        () =>
            USERS_TABLE_CONSTANTS.columns.map((col) => ({
                ...col,
                cell: ({ getValue }) => <p>{String(getValue())}</p>
            })),
        []
    );

    useEffect(() => {
        const loadUsers = async () => {
            try {
                setUsers(await getAllUsers());
            } catch (error) {
                console.error(error);
            }
        }
        loadUsers();
    }, [])

    return (
        <>
            <Header />
            <div className='admin-table-container'>
                <h1>{USERS_TABLE_CONSTANTS.title}</h1>
                <Table
                    data={users}
                    columns={COLUMNS}
                    defaultColumn={USERS_TABLE_CONSTANTS.defaultColumn}
                    pageSize={USERS_TABLE_CONSTANTS.pageSize}
                />
            </div>
        </>
    )
}

export default UsersTable
