import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

export default function LeftSidebar() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Profile
        </Typography>

        <List>
          <ListItem>
            <ListItemText primary="Connections" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Groups" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Saved Posts" />
          </ListItem>
        </List>
      </CardContent>
    </Card>
  );
}
