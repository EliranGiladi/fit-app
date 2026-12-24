import type { ColumnDef } from '@tanstack/react-table';
import type { UserOut } from '@fit/types';

export const USERS_TABLE_CONSTANTS = {
    title: 'Users',
    columns: [
        { accessorKey: 'id', header: 'ID' },
        { accessorKey: 'email', header: 'Email' },
        { accessorKey: 'user_role', header: 'Role' },
    ] as ColumnDef<UserOut>[],
    defaultColumn: { size: 220 },
    pageSize: 8
}
