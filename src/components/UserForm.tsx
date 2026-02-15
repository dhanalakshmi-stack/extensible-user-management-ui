import { useEffect, useState } from "react";
import { TextField, Button, Stack } from "@mui/material";
import { userFormSchema } from "../schema/userFormSchema";

function UserForm({ onSubmit, editingUser }: any) {

  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    if (editingUser) {
      setFormData(editingUser);
    }
  }, [editingUser]);

  const handleChange = (name:string, value:string) => {
    setFormData((prev:any) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e:any) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({});
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>

  {userFormSchema.map((field:any) => (
  <TextField
    key={field.name}
    label={field.label}
    type={field.type}
    fullWidth
    required={field.required}
    value={formData[field.name] || ""}
    
    onChange={(e) => {
      let value = e.target.value;

      // Restrict phone to numbers only while typing
      if (field.name === "phone") {
        value = value.replace(/[^0-9]/g, "");
      }

      // Restrict name fields to letters only
      if (field.name === "firstName" || field.name === "lastName") {
        value = value.replace(/[^A-Za-z ]/g, "");
      }

      handleChange(field.name, value);
    }}

    inputProps={{
      pattern: field.pattern
    }}

    helperText={field.errorMessage}

    InputLabelProps={
      field.type === "date" ? { shrink: true } : {}
    }

    placeholder={
      field.type === "date" ? "Select date" : ""
    }
  />
))}


        <Button type="submit" variant="contained">
          {editingUser ? "Update User" : "Add User"}
        </Button>

      </Stack>
    </form>
  );
}

export default UserForm;
