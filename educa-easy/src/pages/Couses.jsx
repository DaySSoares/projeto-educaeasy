import CourseCard from "../components/CourseCard"
import htmlIcon from "../assets/icons/html.png";
import cssIcon from "../assets/icons/css.png";
import "../css/Courses.css"

const courses = [
    {
        id: 1,
        title: "Aprenda HTML e CSS",
        description:
        "Construa páginas web modernas entendendo a base da web: HTML semântico e CSS responsivo.",
        skills: [
        { name: "HTML", icon: htmlIcon },
        { name: "CSS", icon: cssIcon },
        ],
        duration: "40 horas",
        level: "Iniciante",
    },
    {
        id: 2,
        title: "JavaScript para Iniciantes",
        description:
        "Domine a linguagem que roda em todos os navegadores e comece a criar interações na web.",
        skills: [
        { name: "JavaScript" /* icon: jsIcon */ },
        { name: "Lógica de Programação" },
        ],
        duration: "50 horas",
        level: "Iniciante",
    },
    {
        id: 3,
        title: "React do Zero ao Avançado",
        description:
        "Aprenda a criar SPAs com React, componentes reutilizáveis e integração com APIs.",
        skills: [
        { name: "React" /* icon: reactIcon */ },
        { name: "Hooks" },
        { name: "SPA" },
        ],
        duration: "60 horas",
        level: "Intermediário",
    },
];

function Courses(){
    return (
        <div className="courses-main">
            <div className="courses-header">
                <h2>Cursos</h2>
                <p>Escolha o próximo passo na sua jornada de tecnologia.</p>
            </div>

            {courses.map((course) => (
                <CourseCard
                key={course.id}
                title={course.title}
                description={course.description}
                skills={course.skills}
                duration={course.duration}
                level={course.level}
                />
            ))}
        </div>
  );
}

export default Courses