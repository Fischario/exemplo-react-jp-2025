import './style.css'

function Form() {
    return (
        <section>
          <h2>Formulário Simples</h2>
          <form>
            <div>
              <label for="nome">Nome:</label>
              <input type="text" name="nome" id="inpNome"/>
            </div>
            <div>
              <label for="email">Email:</label>
              <input type="email" name="email" id="inpEmail"/>
            </div>
            <div>
              <label for="mensagem">Mensagem:</label>
              <textarea name="mensagem" id="inpMensagem"></textarea>
            </div>
            <div>
              <label for="idade">Idade:</label>
              <input type="number" name="idade" id="inpIdade" min="18" max="99"/>
            </div>
            <div>
              <label for="cor">Cor:</label>
              <input type="color" name="cor" id="inpCor"/>
            </div>
            <div>
              <label for="anexo">Anexo:</label>
              <input type="file" name="anexo" id="inpAnexo"/>
            </div>
            <button type="submit">Enviar</button>
            <button id="buttonExemplo" type="button">Localizar Bomba</button>
          </form>
        </section>
    )
}

export default Form