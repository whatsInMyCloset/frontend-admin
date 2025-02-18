import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, Box, Container, CircularProgress } from "@mui/material";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:13000";

// Define the expected response structure
interface DashboardData {
  totalUsers: number;
  activeSwaps: number;
  newSignups: number;
}

const Dashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
        try 
        {
            const response = await fetch(`${API_URL}/dashboard`);
            if (!response.ok) 
            {
                throw new Error("Failed to fetch dashboard data");
            }
            const result: DashboardData = await response.json();
            setData(result);
        } 
        catch (err) 
        {
            console.log(err);
            setError("Error fetching dashboard data");
        } 
        finally 
        {
            setLoading(false);
        }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ display: "flex", justifyContent: "center", paddingTop: 5 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ display: "flex", justifyContent: "center", paddingTop: 5 }}>
          <Typography color="error">{error}</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ display: "flex", justifyContent: "space-between", paddingTop: 5 }}>
        <Box sx={{ flex: 1, paddingRight: 2 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Total Users
              </Typography>
              <Typography variant="h4">{data?.totalUsers}</Typography>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: 1, paddingRight: 2 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Active Swaps
              </Typography>
              <Typography variant="h4">{data?.activeSwaps}</Typography>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: 1 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                New Signups
              </Typography>
              <Typography variant="h4">{data?.newSignups}</Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Container>
  );
};

export default Dashboard;
