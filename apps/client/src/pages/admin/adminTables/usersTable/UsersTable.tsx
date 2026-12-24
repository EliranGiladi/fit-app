import { useEffect, useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import type { UserOut } from "@fit/types";
import Header from "../../../../layout/header/Header";
import Table from "../../../../components/table/Table";
import { getAllUsers } from "../../../../api/users";
import { useLanguage } from "../../../../context/LanguageContext";
import './usersTableStyle.scss'

const UsersTable = () => {

    const [users, setUsers] = useState<UserOut[]>([]);
    const { t } = useLanguage();

    const COLUMNS = useMemo<ColumnDef<UserOut>[]>(
        () => [
            {
                accessorKey: 'id',
                header: t.usersTable.columns.id,
                cell: ({ getValue }) => <p>{String(getValue())}</p>,
            },
            {
                accessorKey: 'email',
                header: t.usersTable.columns.email,
                cell: ({ getValue }) => <p>{String(getValue())}</p>,
            },
            {
                accessorKey: 'user_role',
                header: t.usersTable.columns.user_role,
                cell: ({ getValue }) => <p>{String(getValue())}</p>,
            },
        ],
        [t]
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
                <h1>{t.usersTable.title}</h1>
                <Table
                    data={users}
                    columns={COLUMNS}
                    defaultColumn={{ size: 220 }}
                    pageSize={8}
                />
            </div>
        </>
    )
}

export default UsersTable
