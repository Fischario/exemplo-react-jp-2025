import './style.css'

function List({ titulo, exibirPrimeiraLista }) {
    return (
        <section>
            {exibirPrimeiraLista ?
                <>
                    <h2>{titulo}</h2>
                    <h3>Lista não Ordenada:</h3>
                    <ul>
                        <li>Item 1</li>
                        <li>Item 2</li>
                        <li>Item 3</li>
                    </ul>
                    <button id="add-item">Adicionar Item</button>
                </> : null}
            <h3>Lista Ordenada:</h3>
            <ol>
                <li>Primeiro Item</li>
                <li>Segundo Item</li>
                <li>Terceiro Item</li>
            </ol>
        </section>
    )
}

export default List