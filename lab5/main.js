const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");
const close = document.querySelector(".menu__close");

burger.addEventListener("click", () => {
	menu.classList.add("active");
	document.body.classList.add("menu-open");
	burger.setAttribute("aria-expanded", "true");
	close.focus();
});

function closeMenu() {
	menu.classList.remove("active");
	document.body.classList.remove("menu-open");
	burger.setAttribute("aria-expanded", "false");
	burger.focus();
}

close.addEventListener("click", closeMenu);

menu.querySelectorAll("a").forEach((link) => {
	link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && menu.classList.contains("active")) {
		closeMenu();
	}
});

window.addEventListener("resize", () => {
	if (window.innerWidth > 1000 && menu.classList.contains("active")) {
		closeMenu();
	}
});