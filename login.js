const tabLogin = document.getElementById("tabLogin");
const tabRegister = document.getElementById("tabRegister");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const toastContainer = document.getElementById("toastContainer");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d\s]).{8,}$/;

const loginFields = {
	email: document.getElementById("email"),
	password: document.getElementById("password"),
	emailError: document.getElementById("emailError"),
	passwordError: document.getElementById("passwordError"),
	button: document.getElementById("loginBtn"),
};

const registerFields = {
	fullName: document.getElementById("fullName"),
	regEmail: document.getElementById("regEmail"),
	regPassword: document.getElementById("regPassword"),
	confirmPassword: document.getElementById("confirmPassword"),
	fullNameError: document.getElementById("fullNameError"),
	regEmailError: document.getElementById("regEmailError"),
	regPasswordError: document.getElementById("regPasswordError"),
	confirmPasswordError: document.getElementById("confirmPasswordError"),
	button: document.getElementById("registerBtn"),
};

function setVisible(element, visible) {
	element.classList.toggle("hidden", !visible);
}

function setInputState(input, isValid) {
	if (isValid) {
		input.classList.remove("border-red-400", "ring-red-300");
		input.classList.add("border-emerald-400", "ring-emerald-300");
		return;
	}

	input.classList.remove("border-emerald-400", "ring-emerald-300");
	input.classList.add("border-red-400", "ring-red-300");
}

function setButtonState(button, disabled) {
	button.disabled = disabled;
	button.classList.toggle("opacity-60", disabled);
	button.classList.toggle("cursor-not-allowed", disabled);
}

function setTab(activeTab) {
	const loginActive = activeTab === "login";

	tabLogin.className = loginActive
		? "rounded-xl bg-brand px-3 py-2 text-sm font-bold text-black"
		: "rounded-xl px-3 py-2 text-sm font-bold text-zinc-300";
	tabRegister.className = !loginActive
		? "rounded-xl bg-brand px-3 py-2 text-sm font-bold text-black"
		: "rounded-xl px-3 py-2 text-sm font-bold text-zinc-300";

	setVisible(loginForm, loginActive);
	setVisible(registerForm, !loginActive);
}

function showToast(message, type = "success") {
	const toast = document.createElement("div");
	const styleByType = {
		success: "border-emerald-500/40 bg-emerald-400/10 text-emerald-100",
		error: "border-red-500/40 bg-red-500/10 text-red-100",
		info: "border-brand/40 bg-brand/10 text-yellow-50",
	};

	toast.className = `rounded-xl border px-4 py-3 text-sm shadow-lg backdrop-blur ${styleByType[type] || styleByType.info}`;
	toast.textContent = message;
	toastContainer.appendChild(toast);

	setTimeout(() => {
		toast.classList.add("opacity-0", "transition", "duration-300");
		setTimeout(() => toast.remove(), 300);
	}, 2200);
}

function validateLoginEmail() {
	const valid = emailPattern.test(loginFields.email.value.trim());
	setVisible(loginFields.emailError, !valid);
	setInputState(loginFields.email, valid);
	return valid;
}

function validateLoginPassword() {
	const valid = passwordPattern.test(loginFields.password.value);
	setVisible(loginFields.passwordError, !valid);
	setInputState(loginFields.password, valid);
	return valid;
}

function validateName() {
	const valid = registerFields.fullName.value.trim().length >= 3;
	setVisible(registerFields.fullNameError, !valid);
	setInputState(registerFields.fullName, valid);
	return valid;
}

function validateRegisterEmail() {
	const valid = emailPattern.test(registerFields.regEmail.value.trim());
	setVisible(registerFields.regEmailError, !valid);
	setInputState(registerFields.regEmail, valid);
	return valid;
}

function validateRegisterPassword() {
	const valid = passwordPattern.test(registerFields.regPassword.value);
	setVisible(registerFields.regPasswordError, !valid);
	setInputState(registerFields.regPassword, valid);
	return valid;
}

function validateConfirmPassword() {
	const valid =
		registerFields.confirmPassword.value.length > 0 &&
		registerFields.confirmPassword.value === registerFields.regPassword.value;
	setVisible(registerFields.confirmPasswordError, !valid);
	setInputState(registerFields.confirmPassword, valid);
	return valid;
}

function updateLoginButton() {
	const valid = validateLoginEmail() && validateLoginPassword();
	setButtonState(loginFields.button, !valid);
}

function updateRegisterButton() {
	const valid = validateName() && validateRegisterEmail() && validateRegisterPassword() && validateConfirmPassword();
	setButtonState(registerFields.button, !valid);
}

tabLogin.addEventListener("click", () => setTab("login"));
tabRegister.addEventListener("click", () => setTab("register"));

loginFields.email.addEventListener("input", updateLoginButton);
loginFields.password.addEventListener("input", updateLoginButton);
registerFields.fullName.addEventListener("input", updateRegisterButton);
registerFields.regEmail.addEventListener("input", updateRegisterButton);
registerFields.regPassword.addEventListener("input", updateRegisterButton);
registerFields.confirmPassword.addEventListener("input", updateRegisterButton);

loginFields.email.addEventListener("blur", validateLoginEmail);
loginFields.password.addEventListener("blur", validateLoginPassword);
registerFields.fullName.addEventListener("blur", validateName);
registerFields.regEmail.addEventListener("blur", validateRegisterEmail);
registerFields.regPassword.addEventListener("blur", validateRegisterPassword);
registerFields.confirmPassword.addEventListener("blur", validateConfirmPassword);

loginForm.addEventListener("submit", (event) => {
	event.preventDefault();

	const valid = validateLoginEmail() && validateLoginPassword();
	if (!valid) {
		showToast("Please fix login details and try again.", "error");
		return;
	}

	setButtonState(loginFields.button, true);
	loginFields.button.textContent = "VERIFYING...";

	setTimeout(() => {
		showToast("Login successful.", "success");
		loginFields.button.textContent = "LOG IN";
		updateLoginButton();
	}, 900);
});

registerForm.addEventListener("submit", (event) => {
	event.preventDefault();

	const valid = validateName() && validateRegisterEmail() && validateRegisterPassword() && validateConfirmPassword();
	if (!valid) {
		showToast("Registration form has errors.", "error");
		return;
	}

	setButtonState(registerFields.button, true);
	registerFields.button.textContent = "CREATING ACCOUNT...";
	showToast("Registration successful. Redirecting...", "success");

	const name = registerFields.fullName.value.trim();
	setTimeout(() => {
		window.location.href = `./success.html?type=registration&name=${encodeURIComponent(name)}`;
	}, 1000);
});

setTab("login");
updateLoginButton();
updateRegisterButton();
