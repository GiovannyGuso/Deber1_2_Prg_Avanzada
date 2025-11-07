import { DataGrid } from '@mui/x-data-grid';
import { Box } from '@mui/material';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'nombres', headerName: 'Nombres', flex: 1 },
  { field: 'framework', headerName: 'Framework', flex: 1 },
  { field: 'repositorio', headerName: 'Repositorio', flex: 1 },
];

const rows = [
  { id: 1, nombres: 'DURAN SANCHEZ, GIOVANNY', framework: 'React', repositorio: 'MUI – Material UI' },
];

export default function StudentsTable() {
  return (
    <Box sx={{ height: 300, width: '100%' }}>
      <DataGrid rows={rows} columns={columns} pageSizeOptions={[5]} />
    </Box>
  );
}
