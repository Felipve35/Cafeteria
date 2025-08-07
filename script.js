function MostrarModal () {
    modal.style.left = '50%'
    mascara.style.visibility = 'visible'
}

const modal = document.querySelector(".modal")
const mascara = document.querySelector(".mascara-modal")

function esconderModal () {
    modal.style.left = '-30%'
    mascara.style.visibility = 'visible'
}