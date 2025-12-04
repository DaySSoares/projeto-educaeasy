import esquiloImg from '../assets/landPage-elements/landPage-esquilo.png';
import firstImg from '../assets/landPage-elements/landPage-firstImage.png';
import '../css/Home.css';

function Home () {
    return <div>
        <section class="hero">
        <div class="hero-content">
            <div class="hero-text">
                <h1>Comece a programar do zero</h1>
                <p><b>Rápido e Sem Complicações</b></p>
                <p>Sua jornada no mundo da tecnologia começa aqui. Cursos práticos, do básico ao avançado, para você se tornar um dev completo.</p>
                <a href="login.html" class="hero-button">Começar agora!</a>
            </div>
            <div class="hero-image">
                <img src={esquiloImg} alt="esquilo-educa-easy" />
            </div>
        </div>
    </section>
    <section class="future-section">
        <div class="future-content">
            <div class="future-image">
                <img src={firstImg} alt="esquilo-educa-easy" />
            </div>
            <div class="future-text">
                <h1>Construa o seu futuro na tecnologia</h1>
                <p>Com o EducaEasy você aprende as habilidades mais requisitadas do mercado e transforma sua carreira, no seu ritmo</p>
                <a href="cursos.html" class="future-button">Ver todos os cursos</a>
            </div>

        </div>
    </section>
        </div>
    
}

export default Home