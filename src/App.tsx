import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./UserList";
import { createUser, getUsers, deleteUser, updateUser } from "./services/userService";
import { toast, ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import { IconButton, AppBar, Toolbar, Typography, Container, Paper } from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

function App({ mode, setMode }: any) {

  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState<any>(null);

  const loadUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSubmit = async (data:any) => {

    if(editingUser){
      await updateUser(editingUser.id, data);
      toast.success("User updated");
      setEditingUser(null);
    } else {
      await createUser(data);
      toast.success("User added successfully");
    }

    loadUsers();
  };

  const handleDelete = async (id:number) => {
    await deleteUser(id);
    toast.success("User deleted");
    loadUsers();
  };

  const handleEdit = (user:any) => {
    setEditingUser(user);
  };

  return (
    <>
      <AppBar 
  position="static"
  sx={{
   background:
  mode === "light"
    ? "linear-gradient(135deg, #f5f7fa 0%, #e4ecf7 100%)"
    : "linear-gradient(135deg, #141e30 0%, #243b55 100%)",

  }}
>

        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
       <Typography
  variant="h6"
  sx={{
    color: mode === "light" ? "#333" : "#fff",
    fontWeight: 600,
    letterSpacing: 0.5
  }}
>
  User Management
</Typography>


          <IconButton color="inherit" onClick={() => setMode(mode === "light" ? "dark" : "light")}>
            {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
          </IconButton>
        </Toolbar>
      </AppBar>

<Container
  maxWidth="lg"
  sx={{
    mt: 4,
    mb: 4,
    background:
      mode === "light"
        ? "linear-gradient(135deg, #f5f7fa 0%, #e4ecf7 100%)"
        : "linear-gradient(135deg, #141e30 0%, #243b55 100%)",
    minHeight: "100vh",
    padding: 4,
    borderRadius: 3
  }}
>

       <Paper 
  elevation={3}
  sx={{ 
    p: 3, 
    mb: 4,
    borderRadius: 3,
    backdropFilter: "blur(10px)",
background:
  mode === "light"
    ? "rgba(255,255,255,0.9)"
    : "rgba(30,30,30,0.9)",
    color: mode === "light" ? "#000" : "#fff"

  }}
>

          <Typography variant="h6" gutterBottom>
            {editingUser ? "Edit User" : "Add User"}
          </Typography>

          <UserForm
            onSubmit={handleSubmit}
            editingUser={editingUser}
          />
        </Paper>

       <Paper 
  elevation={3}
  sx={{ 
    p: 3, 
    mb: 4,
    borderRadius: 3,
    backdropFilter: "blur(10px)",
background:
  mode === "light"
    ? "rgba(255,255,255,0.9)"
    : "rgba(30,30,30,0.9)",
    color: mode === "light" ? "#000" : "#fff"

  }}
>

          <Typography variant="h6" gutterBottom>User List</Typography>
          <UserList
            users={users}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        </Paper>

      </Container>

      <ToastContainer />
    </>
  );
}

export default App;
