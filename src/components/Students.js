import React from 'react'
import DataTable from 'react-data-table-component';

const Student = () => {
    const data = [
        { "id": 1, "name": "abc", "email": "abc@gmail.com" },
        { "id": 2, "name": "pqr", "email": "pqr@gmail.com" },
        { "id": 3, "name": "xyz", "email": "xyz@gmail.com" },
        { "id": 4, "name": "asd", "email": "asd@gmail.com" },
        { "id": 5, "name": "abc", "email": "abc@gmail.com" },
        { "id": 6, "name": "abc", "email": "abc@gmail.com" },
        { "id": 7, "name": "pqr", "email": "pqr@gmail.com" },
        { "id": 8, "name": "xyz", "email": "xyz@gmail.com" },
        { "id": 9, "name": "asd", "email": "asd@gmail.com" },
        { "id": 10, "name": "abc", "email": "abc@gmail.com" },
        { "id": 11, "name": "pqr", "email": "pqr@gmail.com" },
        { "id": 12, "name": "xyz", "email": "xyz@gmail.com" },
        { "id": 13, "name": "asd", "email": "asd@gmail.com" },
    ];
    const columns = [
        {
            name: 'ID',
            selector: row => row.id,
        },
        {
            name: 'NAME',
            selector: row => row.name,
            sortable: true,
        },
        {
            name: 'EMAIL',
            selector: row => row.email,
            sortable: true,
        },
        {
            name: "Actions",
            cell: (row) => (
                <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-primary" >View</button>
                    <button className="btn btn-sm btn-warning">Edit</button>
                    <button className="btn btn-sm btn-danger" >Delete</button>
                </div>
            ),
        }
    ];
    return (
        <div>
            <DataTable
                title="Student List"
                columns={columns}
                data={data}
                pagination
                selectableRows
                striped
            />
        </div>
    )
}

export default Student