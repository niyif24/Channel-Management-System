import React from "react";
import {DataGrid, GridToolbar} from "@mui/x-data-grid";

export function DataTable ({ rows, columns }) {

    return (
        <div style={{ height: 618, width: '100%' }}>
            <DataGrid
                rows={rows}
                columns={columns}
                initialState={{
                    pagination: {
                        paginationModel: { page: 0, pageSize: 9 },
                    },
                }}
                // pageSizeOptions={[5, 10, 20]}
                // pageSize={5} // Set the number of rows per page
                disableRowSelectionOnClick
                disableColumnSelector
                disableDensitySelector
                slots={{ toolbar: GridToolbar }}
                slotProps={{
                    toolbar: {
                        showQuickFilter: true,
                    },
                }}
            />
        </div>
    );
}