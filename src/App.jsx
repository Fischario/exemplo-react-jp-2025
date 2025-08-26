import esqueleto from './assets/esqueleto-capoeira.gif'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import List from './components/List'
import Images from './components/Images'
import Form from './components/Form'

function App() {
  return (
    <>
      <Header />
      <main>
        {/* <img src={esqueleto} alt="izkeletu-kapoeira" /> */}
        <List titulo="Batata" exibirPrimeiraLista={true}/>
        <Images />
        <Form />

      </main>
      <Footer />
    </>
  )
}

export default App
