// Part 1:Simple CRUD Operations Using Express.js
// -------------------
// Link Postman: https://web.postman.co/workspace/My-Workspace~5a4b1670-7cd8-4a63-8162-fd8f0e5d8bc6/collection/40360931-85692c2e-6fa6-47f2-a951-3b090fcffe2c?action=share&source=copy-link&creator=40360931
const express = require("express");
const app = express();
const port = 3001;
let users = [];

app.use(express.json());

app
  .route("/user")
  .get((req, res) => {
    return res.send({ users });
  })
  .post((req, res) => {
    const { name, age, email } = req.body;
    const userExists = users.find((user) => user.email === email);
    if (userExists) {
      return res.status(404).json({ message: "Email already exists." });
    }
    users.push({ id: users.length + 1, name, age, email });
    return res.json({ message: "User added successfully.", users });
  });

app
  .route("/user/:id")
  .get((req, res) => {
    const { id } = req.params;
    let userExists = users.find((user) => user.id === parseInt(id));
    if (userExists) {
      return res
        .status(200)
        .json({ user: userExists });
    }
    return res.status(404).json({ message: "User not found." });
  })
  .patch((req, res) => {
    const { id } = req.params;
    const { age } = req.body;
    let userExists = users.find((user) => user.id === parseInt(id));
    if (userExists) {
      userExists.age = age;
      return res
        .status(200)
        .json({ message: "User age updated successfully.", user: userExists });
    }
    return res.status(404).json({ message: "User ID not found." });
  })
  .delete((req, res) => {
    const { id } = req.params;
    const userIndex = users.findIndex((user) => user.id === parseInt(id));
    if (userIndex === -1) {
      return res.status(404).json({ message: "User ID not found." });
    }
    users.splice(userIndex, 1);
    return res
      .status(200)
      .json({ message: "User deleted successfully.", users });
  });

app.get("/user/getByName", (req, res) => {
  const { name } = req.query;
  const filterUsers = users.filter((user) => user.name === name);
  if (filterUsers.length > 0) {
    return res.status(200).json({ users: filterUsers });
  }
  return res.status(404).json({ message: "User name not found." });
});

app.get("/user/filter", (req, res) => {
  const { minAge } = req.query;
  const filterUsers = users.filter((user) => user.age >= parseInt(minAge));
  if (filterUsers.length > 0) {
    return res.status(200).json({ users: filterUsers });
  }
  return res.status(404).json({ message: "No user found." });
});

app.use((res, req) => {
  return res.status(404).json({ message: "404 Not Found." });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

// 