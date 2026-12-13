const usersDiv = document.getElementById("users");
const message = document.getElementById("message");
const searchInput = document.getElementById("search");   // ① new

let allUsers = [];   // ② keep the full list in a variable

async function getUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();
        allUsers = users;              // ③ store the full list
        message.textContent = "";

        renderUsers(allUsers);         // ④ render via a reusable function

    } catch (error) {
        message.textContent = error.message;
    }
}

// ⑤ reusable render function
function renderUsers(users) {
    usersDiv.innerHTML = "";           // clear previous cards

    if (users.length === 0) {
        message.textContent = "No users found";
        return;
    }

    message.textContent = "";

    users.forEach(user => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${user.name}</h3>
            <p>Email: ${user.email}</p>
            <p>City: ${user.address.city}</p>
        `;

        usersDiv.appendChild(card);
    });
}

// ⑥ search listener
searchInput.addEventListener("input", (event) => {
    const query = event.target.value.toLowerCase().trim();

    const filtered = allUsers.filter(user =>
        user.name.toLowerCase().includes(query)
    );

    renderUsers(filtered);
});

getUsers();