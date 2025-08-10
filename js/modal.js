

// MODAL


const modal = document.querySelector(".modal");
const modalBtn = document.querySelector("#btn-get");
const modalX = document.querySelector(".modal_close");

const openModal = () => {
    modal.style.display = "block";
}
const closeModal = () => {
    modal.style.display = "none";
}

modalBtn.onclick = openModal
modalX.onclick = closeModal
modal.onclick = (e) => {
    if (e.target === modal) closeModal()

}

const onScroll = () => {
    if(window.scrollY + window.innerHeight >= document.documentElement.scrollHeight) {
        openModal()
        window.removeEventListener('scroll', onScroll);
    }
}

window.addEventListener('scroll', onScroll)

setTimeout(() => openModal(), 10000);

