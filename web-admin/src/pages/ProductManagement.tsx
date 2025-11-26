import * as React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../api/adminApi';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import {CircularProgress} from "@mui/material";

export default function ProductManagement() {
  const { data, error, isLoading } = useQuery({
      queryKey: ['products'],
      queryFn: getProducts
  });

  if (isLoading) return <CircularProgress />;
  if (error) return <Typography color="error">An error has occurred: {error.message}</Typography>;

  return (
    <TableContainer component={Paper}>
        <Typography variant="h6" sx={{ m: 2 }}>Product Management</Typography>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Stock</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data?.data?.map((product) => (
            <TableRow
              key={product.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {product.id}
              </TableCell>
              <TableCell>{product.name}</TableCell>
              <TableCell>{product.price}</TableCell>
              <TableCell>{product.stock_quantity}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
