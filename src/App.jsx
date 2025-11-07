import { Container, Typography, Grid, Box } from '@mui/material';
import NavBar from './components/NavBar';
import StudentCard from './components/StudentCard';
import StudentsTable from './components/StudentsTable';

export default function App() {
  return (
    <>
      <NavBar />
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Ejecución del Proyecto – Taller 1.2
        </Typography>
        <Typography variant="body1" gutterBottom>
          Demostración del uso de componentes de Material UI.
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <StudentCard />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ p: 2, border: '1px dashed', borderColor: 'divider', borderRadius: 2 }}>
              <StudentsTable />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
