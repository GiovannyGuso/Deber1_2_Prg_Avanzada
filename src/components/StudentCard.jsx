import { Card, CardContent, CardActions, Typography, Avatar, Button, Stack } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';

export default function StudentCard() {
  return (
    <Card>
      <CardContent>
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar>
            <PersonIcon />
          </Avatar>
          <div>
            <Typography variant="h6">DURAN SANCHEZ, GIOVANNY FRANCI</Typography>
            <Typography variant="body2" color="text.secondary">
              Proyecto base con Material UI – React
            </Typography>
          </div>
        </Stack>
      </CardContent>
      <CardActions sx={{ justifyContent: 'flex-end' }}>
        <Button variant="contained">Ver detalles</Button>
        <Button variant="outlined">Acciones</Button>
      </CardActions>
    </Card>
  );
}
