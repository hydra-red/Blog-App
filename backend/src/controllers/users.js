async function registerUser(req, res) {
  res.json({ message: "Register user route" });
}

function loginUser(req, res) {
  res.json({ message: "Login user route" });
}

function getUser(req, res) {
  res.json({ message: "User route is working" });
}

function changeAvatar(req, res) {
  res.json({ message: "change avatar user route" });
}

function editUser(req, res) {
  res.json({ message: "edit user route" });
}

function getAuthors(req, res) {
  res.json({ message: "Authors route" });
}

export { registerUser, loginUser, getUser, changeAvatar, editUser, getAuthors };
