// js/scripts.js

// Seleciona todas as imagens que possuem o atributo data-src dentro de .image-container
const imagesToLoad = document.querySelectorAll(".image-container img[data-src]");

// Opções para o observador: a imagem será carregada quando estiver 10% visível
const observerOptions = {
    threshold: 0.1,
};

// Função que será chamada quando uma imagem entrar na tela
const loadImage = (image) => {
    // Pega a URL de alta qualidade do atributo 'data-src'
    const highResSrc = image.dataset.src;
    if (highResSrc) {
        // Atribui a URL ao 'src', o que faz o navegador carregar a imagem
        image.src = highResSrc;
    }
};

// Cria o observador
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // Se a imagem está visível na tela (intersecting)
        if (entry.isIntersecting) {
            // Carrega a imagem correspondente
            loadImage(entry.target);
            // Para de observar esta imagem, pois o trabalho já foi feito
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Inicia a observação para cada imagem da lista
imagesToLoad.forEach(image => {
    observer.observe(image);
});