async function loadUsers() {
  const response = await fetch("data/users.json");
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const users = await response.json();
  return users;
}

document.addEventListener("DOMContentLoaded", async () => {
  let users = [];

  try {
    users = await loadUsers();
  } catch (error) {
    console.error("Error!", error);
  }

  console.log(users);
});
