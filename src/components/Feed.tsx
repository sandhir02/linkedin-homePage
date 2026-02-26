import { Card, CardContent, Typography, Stack } from "@mui/material";

export default function Feed() {
  return (
    <Stack spacing={3}>
      {[1, 2, 3, 4, 5, 6].map((post) => (
        <Card key={post}>
          <CardContent>
            <Typography variant="h6">User Name</Typography>
            <Typography variant="body2" color="text.secondary">
              2 hours ago
            </Typography>
            <Typography sx={{ mt: 2 }}>
              This is a sample LinkedIn-style post content.
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
}
