import './style.css'

function Images() {
    return (
        <section>
          <h2>Seção de Imagens e Vídeos</h2>
          <figure>
            <h3>Imagem - Pato Donald</h3>
            <img src="assets/patodonald.jpg" alt="pato donald" width="300"/>
          </figure>
          <figure>
            <h3>Vídeo - Melhor Música feita por IA</h3>
            <iframe width="600" height="350" src="https://www.youtube.com/embed/0Xi9HTX8OJI" title="Zetbit on the keys again (with lyrics) - Programmer music" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </figure>
        </section>
    )
}

export default Images