export const userFormSchema = [
  {
    name: "firstName",
    label: "First Name",
    type: "text",
    required: true,
    pattern: "^[A-Za-z ]+$",
    errorMessage: "Only letters allowed"
  },
  {
    name: "lastName",
    label: "Last Name",
    type: "text",
    required: true,
    pattern: "^[A-Za-z ]+$",
    errorMessage: "Only letters allowed"
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    required: true,
    pattern: "^[0-9]{10}$",
    errorMessage: "Enter valid 10 digit number"
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    required: true
  },
  {
    name: "dob",
    label: "Date of Birth",
    type: "date",
    required: false
  }
];
