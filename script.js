

const games = [
    {
        name: "Grand Theft Auto V",
        category: "Action",
        price: 3.99,
        icon: "🚗",
        downloadUrl: "",
        fileSize: "110 GB"
    },
    {
        name: "Red Dead Redemption 2",
        category: "Adventure",
        price: 3.99,
        icon: "🤠",
        downloadUrl: "",
        fileSize: "120 GB"
    },
    {
        name: "Forza Horizon 5",
        category: "Racing",
        price: 3.99,
        icon: "🏎️",
        downloadUrl: "",
        fileSize: "110 GB"
    },
    {
        name: "Minecraft",
        category: "Adventure",
        price: 4.99,
        icon: "⛏️",
        downloadUrl: "",
        fileSize: "2 GB"
    },
    {
        name: "Cyberpunk 2077",
        category: "Action",
        price: 4.99,
        icon: "🤖",
        downloadUrl: "",
        fileSize: "70 GB"
    },
    {
        name: "Need for Speed",
        category: "Racing",
        price: 4.99,
        icon: "🏁",
        downloadUrl: "",
        fileSize: "50 GB"
    }
];

const gamesGrid = document.getElementById("gamesGrid");
const searchInput = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filter");

const gameDetails = document.getElementById("gameDetails");
const detailName = document.getElementById("detailName");
const detailCategory = document.getElementById("detailCategory");
const detailPrice = document.getElementById("detailPrice");
const detailSize = document.getElementById("detailSize");
const downloadButton = document.getElementById("downloadButton");
const backButton = document.getElementById("backButton");
const addToCart = document.getElementById("addToCart");

let currentCategory = "All";
let selectedGame = null;
let cart = [];

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartSection = document.getElementById("cartSection");
const cartButton = document.getElementById("cartButton");

function openGameDetails(game) {
    selectedGame = game;

    detailName.textContent = game.name;
    detailCategory.textContent = game.category;
    detailPrice.textContent = "$" + game.price.toFixed(2);
    detailSize.textContent = game.fileSize;
    gamesGrid.style.display = "none";
    gameDetails.style.display = "block";
}

backButton.addEventListener("click", () => {
    gameDetails.style.display = "none";
    gamesGrid.style.display = "grid";
});
addToCart.addEventListener("click", () => {
    if (selectedGame) {
        cart.push(selectedGame);

        updateCart();

        alert(selectedGame.name + " added to cart successfully!");
    }
});

function displayGames(list) {
    gamesGrid.innerHTML = "";

    if (list.length === 0) {
        gamesGrid.innerHTML = "<p>No games found.</p>";
        return;
    }

    list.forEach(game => {
        const card = document.createElement("div");
        card.className = "game-card";

        card.innerHTML = `
            <div class="game-art">${game.icon}</div>
            <div class="game-info">
                <h3>${game.name}</h3>
                <p>${game.category}</p>
                <div class="game-bottom">
                    <span class="price">$${game.price.toFixed(2)}</span>
                    <button class="buy-btn">Buy Now</button>
                </div>
            </div>
        `;

        gamesGrid.appendChild(card);

        const buyButton = card.querySelector(".buy-btn");

        buyButton.addEventListener("click", () => {
            openGameDetails(game);
        });
    });
}

function filterGames() {
    const searchText = searchInput.value.toLowerCase();

    const filteredGames = games.filter(game => {
        const matchesSearch =
            game.name.toLowerCase().includes(searchText);

        const matchesCategory =
            currentCategory === "All" ||
            game.category === currentCategory;

        return matchesSearch && matchesCategory;
    });

    displayGames(filteredGames);
}

searchInput.addEventListener("input", filterGames);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");
        currentCategory = button.dataset.category;

        filterGames();
    });
});

displayGames(games);
function updateCart() {
    cartCount.textContent = cart.length;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((game, index) => {
        total += game.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${game.icon} ${game.name}</span>
                <span>$${game.price.toFixed(2)}</span>
                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    cartTotal.textContent = "$" + total.toFixed(2);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}
cartButton.addEventListener("click", () => {
    cartSection.style.display = "block";
    gameDetails.style.display = "none";
    gamesGrid.style.display = "none";

    cartSection.scrollIntoView({
        behavior: "smooth"
    });
});

document.getElementById("continueShopping").addEventListener("click", () => {
    cartSection.style.display = "none";
    gameDetails.style.display = "none";
    gamesGrid.style.display = "grid";
});
const checkoutButton = document.getElementById("checkoutButton");

checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let total = 0;
    let orderDetails = "Your Order:\n\n";

    cart.forEach(game => {
        orderDetails += game.name + " - $" + game.price.toFixed(2) + "\n";
        total += game.price;
    });

    orderDetails += "\nTotal: $" + total.toFixed(2);

    const confirmOrder = confirm(orderDetails + "\n\nConfirm your order?");

    if (confirmOrder) {
        alert("Your order has been confirmed successfully!");

        cart = [];
        updateCart();
    }
});


// Login System

const loginButton = document.getElementById("loginButton");
const userName = document.getElementById("userName");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");

loginButton.addEventListener("click", function () {
    loginModal.style.display = "flex";
});

closeLogin.addEventListener("click", function () {
    loginModal.style.display = "none";
});

loginModal.addEventListener("click", function (event) {
    if (event.target === loginModal) {
        loginModal.style.display = "none";
    }
});
const submitLogin = document.getElementById("submitLogin");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginMessage = document.getElementById("loginMessage");
submitLogin.addEventListener("click", function () {

    if (loginEmail.value.trim() === "" || loginPassword.value.trim() === "") {
        loginMessage.textContent = "Please enter your email and password.";
        loginMessage.style.color = "red";
        return;
    }

    let savedUsers = JSON.parse(localStorage.getItem("users")) || [];

    let foundUser = savedUsers.find(user =>
        user.email === loginEmail.value.trim() &&
        user.password === loginPassword.value
    );

    if (!foundUser) {
        loginMessage.textContent = "Invalid email or password!";
        loginMessage.style.color = "red";
        return;
    }

    loginMessage.textContent = "Welcome, " + foundUser.name + "!";
    userName.textContent = "Hello, " + foundUser.name;
userName.style.display = "inline";
    loginMessage.style.color = "#00c896";
    loginButton.textContent = "Sign Out";

    setTimeout(() => {
        loginModal.style.display = "none";
    }, 1500);

});
loginButton.addEventListener("click", function () {

    if (loginButton.textContent === "Sign Out") {

        loginButton.textContent = "Sign In";

        userName.style.display = "none";

        loginEmail.value = "";
        loginPassword.value = "";
        loginMessage.textContent = "";

        alert("You have signed out successfully!");

    }

});
// Signup System

const signupModal = document.getElementById("signupModal");
const showSignup = document.getElementById("showSignup");
const closeSignup = document.getElementById("closeSignup");
const backToLogin = document.getElementById("backToLogin");

const signupName = document.getElementById("signupName");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const submitSignup = document.getElementById("submitSignup");
const signupMessage = document.getElementById("signupMessage");

showSignup.addEventListener("click", () => {
    loginModal.style.display = "none";
    signupModal.style.display = "flex";
});

closeSignup.addEventListener("click", () => {
    signupModal.style.display = "none";
});

backToLogin.addEventListener("click", () => {
    signupModal.style.display = "none";
    loginModal.style.display = "flex";
});

submitSignup.addEventListener("click", () => {

    if (
        signupName.value.trim() === "" ||
        signupEmail.value.trim() === "" ||
        signupPassword.value.trim() === ""
    ) {
        signupMessage.textContent = "Please fill in all fields!";
        signupMessage.style.color = "red";
        return;
    }
    let savedUsers = JSON.parse(localStorage.getItem("users")) || [];

let emailExists = savedUsers.some(user => user.email === signupEmail.value.trim());

if (emailExists) {
    signupMessage.textContent = "This email is already registered!";
    signupMessage.style.color = "red";
    return;
}
    if (!signupEmail.value.includes("@") || !signupEmail.value.includes(".")) {
    signupMessage.textContent = "Please enter a valid email address!";
    signupMessage.style.color = "red";
    return;
}

   savedUsers.push({
    name: signupName.value.trim(),
    email: signupEmail.value.trim(),
    password: signupPassword.value
});

localStorage.setItem("users", JSON.stringify(savedUsers));

signupMessage.textContent = "Account created successfully!";
signupMessage.style.color = "#00c896";
});

// Admin Dashboard

const adminButton = document.getElementById("adminButton");
const adminModal = document.getElementById("adminModal");
const closeAdmin = document.getElementById("closeAdmin");

adminButton.addEventListener("click", () => {
    adminModal.style.display = "flex";
    displayAdminGames();
});

closeAdmin.addEventListener("click", () => {
    adminModal.style.display = "none";
});

adminModal.addEventListener("click", (event) => {
    if (event.target === adminModal) {
        adminModal.style.display = "none";
    }
});
// Admin Add Game System

const newGameName = document.getElementById("newGameName");
const newGameCategory = document.getElementById("newGameCategory");
const newGamePrice = document.getElementById("newGamePrice");
const newGameIcon = document.getElementById("newGameIcon");

const addGameButton = document.getElementById("addGameButton");

addGameButton.addEventListener("click", () => {

    if (
        newGameName.value.trim() === "" ||
        newGamePrice.value === "" ||
        newGameIcon.value.trim() === ""
    ) {
        alert("Please fill in all fields!");
        return;
    }

    const newGame = {
        name: newGameName.value.trim(),
        category: newGameCategory.value,
        price: Number(newGamePrice.value),
        icon: newGameIcon.value.trim()
    };

    games.push(newGame);

    displayGames(games);

    displayAdminGames();

    alert("Game added successfully!");

});
// Display Games in Admin Dashboard

const adminGamesList = document.getElementById("adminGamesList");

function displayAdminGames() {

    adminGamesList.innerHTML = "";

    games.forEach((game, index) => {

        adminGamesList.innerHTML += `
    <div class="admin-game">
        <span>${game.icon} ${game.name}</span>
        <span>$${game.price.toFixed(2)}</span>

        <button onclick="deleteGame(${index})">
            Delete
        </button>
    </div>
`;

    });

}
function deleteGame(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this game?"
    );

    if (confirmDelete) {

        games.splice(index, 1);

        displayGames(games);

        displayAdminGames();

        alert("Game deleted successfully!");

    }

}