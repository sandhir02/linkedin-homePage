"use client";

import Feed from "@/src/components/Feed";
import LeftSidebar from "@/src/components/LeftSidebar";
import RightSidebar from "@/src/components/RightSidebar";
import { Container, Grid, Box } from "@mui/material";

export default function HomePage() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 3, mb: 0, height: { sm: "100vh" } }} mb={3}>
        <Grid container spacing={3} sx={{ height: "100%" }}>
          {/* Left Sidebar */}
          <Grid size={{ xs: 12, sm: 4, md: 3 }}>
            <Box
              sx={{
                position: { sm: "sticky" },
                top: { sm: 24 },
              }}>
              <LeftSidebar />
            </Box>
          </Grid>

          {/* Center Feed */}
          <Grid size={{ xs: 12, sm: 8, md: 6 }} mb={{ sm: 3 }}>
            <Feed />

            <Box
              sx={{
                position: { sm: "sticky" },
                top: { md: 24 },
                mt: 4,
                display: { md: "none" },
              }}>
              <RightSidebar />
            </Box>
          </Grid>

          {/* Right Sidebar */}
          <Grid size={{ xs: 12, sm: 8, md: 3 }}>
            <Box
              sx={{
                position: { sm: "sticky" },
                top: { md: 24 },
                display: { xs: "none", md: "block" },
              }}>
              <RightSidebar />
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}
