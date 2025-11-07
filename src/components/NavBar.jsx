import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import SchoolIcon from '@mui/icons-material/School';

export default function NavBar() {
  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <SchoolIcon sx={{ mr: 1 }} />
        <Typography variant="h6">
          Taller 1.2 – React MUI (Giovanny Durán)
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
