import * as React from 'react';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Mock Data
const salesData = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 2000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

const categoryData = [
  { name: 'Electronics', value: 400 },
  { name: 'Books', value: 300 },
  { name: 'Clothing', value: 300 },
  { name: 'Home Goods', value: 200 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const StatCard = ({ title, value }) => (
    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 140 }}>
        <Typography component="h2" variant="h6" color="primary" gutterBottom>
            {title}
        </Typography>
        <Typography component="p" variant="h4">
            {value}
        </Typography>
    </Paper>
);

export default function Dashboard() {
  return (
    <Grid container spacing={3}>
      {/* Stat Cards */}
      <Grid item xs={12} md={3}>
        <StatCard title="Total Users" value="1,024" />
      </Grid>
      <Grid item xs={12} md={3}>
        <StatCard title="Total Sales" value="$34,021.65" />
      </Grid>
      <Grid item xs={12} md={3}>
        <StatCard title="Active Orders" value="35" />
      </Grid>
      <Grid item xs={12} md={3}>
        <StatCard title="New Signups Today" value="12" />
      </Grid>
      
      {/* Sales Chart */}
      <Grid item xs={12} md={8}>
        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 240 }}>
            <Typography variant="h6" gutterBottom>Today's Sales</Typography>
            <ResponsiveContainer>
                <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="sales" stroke="#8884d8" activeDot={{ r: 8 }} />
                </LineChart>
            </ResponsiveContainer>
        </Paper>
      </Grid>
      
      {/* Category Chart */}
      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 240 }}>
          <Typography variant="h6" gutterBottom>Product Categories</Typography>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>
    </Grid>
  );
}
