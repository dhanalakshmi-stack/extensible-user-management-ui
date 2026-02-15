import { Table, TableHead, TableRow, TableCell, TableBody, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

const UserList = ({ users, onDelete, onEdit }: any) => {

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>S.No</TableCell>
          <TableCell>Name</TableCell>
          <TableCell>Phone</TableCell>
          <TableCell>Email</TableCell>
          <TableCell>Action</TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        {users.map((user:any, index:number) => (
          <TableRow key={user.id}>
            
            {/* Serial Number */}
            <TableCell>{index + 1}</TableCell>

            <TableCell>{user.firstName} {user.lastName}</TableCell>
            <TableCell>{user.phone}</TableCell>
            <TableCell>{user.email}</TableCell>

            <TableCell>

              <IconButton onClick={() => onEdit(user)}>
                <EditIcon />
              </IconButton>

              <IconButton onClick={() => onDelete(user.id)}>
                <DeleteIcon />
              </IconButton>

            </TableCell>

          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default UserList;
