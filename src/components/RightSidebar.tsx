import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

export default function RightSidebar() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Trending
        </Typography>

        <List>
          <ListItem>
            <ListItemText primary="#WebDevelopment" />
          </ListItem>
          <ListItem>
            <ListItemText primary="#NextJS" />
          </ListItem>
          <ListItem>
            <ListItemText primary="#MaterialUI" />
          </ListItem>
        </List>
      </CardContent>
    </Card>
  );
}
