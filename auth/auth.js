


function getUsers() {
    return JSON.parse(localStorage.getItem("aura_users")) || [];
}

function setUsers(users) {
    localStorage.setItem("aura_users", JSON.stringify(users));
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem("aura_currentUser")) || null;
}


function handleRegister(name, email, password, role = "customer") {
    const users = getUsers();
    
    
    const userExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (userExists) {
        return { success: false, message: "An account with this email address already exists." };
    }

    const newUser = {
        id: "usr-" + Math.floor(1000 + Math.random() * 9000),
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password: password, 
        role: role,
        date: new Date().toISOString()
    };

    users.push(newUser);
    setUsers(users);

    return { success: true, message: "Registration successful!" };
}


function handleLogin(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    
    if (!user) {
        return { success: false, message: "Invalid email address or password." };
    }

    
    localStorage.setItem("aura_currentUser", JSON.stringify(user));
    return { success: true, user: user };
}


function performLogout() {
    localStorage.removeItem("aura_currentUser");
    
    const currentPath = window.location.pathname;
    if (currentPath.includes("/admin/")) {
        window.location.href = "../auth/login.html";
    } else {
        window.location.href = "auth/login.html";
    }
}


function protectRoute(requiredRole = null) {
    const user = getCurrentUser();

    
    const currentPath = window.location.pathname;
    let loginRedirectPath = "auth/login.html";
    let indexRedirectPath = "index.html";

    if (currentPath.includes("/admin/") || currentPath.includes("/auth/")) {
        loginRedirectPath = "../auth/login.html";
        indexRedirectPath = "../index.html";
    }

    
    if (!user) {
        window.location.href = loginRedirectPath;
        return false;
    }

    
    if (requiredRole && user.role !== requiredRole) {
        
        window.location.href = indexRedirectPath;
        return false;
    }

    return true;
}
