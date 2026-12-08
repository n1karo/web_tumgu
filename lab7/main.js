/* ====================== burger menu ====================== */

const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");
const close = document.querySelector(".menu__close");

burger.addEventListener("click", () => {
	menu.classList.add("active");
	document.body.classList.add("menu-open");
});

function closeMenu() {
	menu.classList.remove("active");
	document.body.classList.remove("menu-open");
}

close.addEventListener("click", closeMenu);

menu.querySelectorAll("a").forEach((link) => {
	link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
	if (window.innerWidth > 1000) {
		closeMenu();
	}
});

/* ========================= FAQ ================================ */

const faqItems = document.querySelectorAll(".faq__item");

faqItems.forEach((item) => {
	const question = item.querySelector(".faq__question");

	question.addEventListener("click", () => {
		const isActive = item.classList.toggle("active");

		question.setAttribute("aria-expanded", isActive);
	});
});