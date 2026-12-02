import todoImage from "../assets/todo.webp";
import socialMediaImage from "../assets/SocialMedia.jpg";
import calculatorImage from "../assets/calculator.webp";
import clockImage from "../assets/clock.jpg";
import weatherImage from "../assets/Weather.jpg";
import notesImage from "../assets/Notas.jpg";

const projects = [
  {
    id: 1,
    image: todoImage,
    title: "Todo List App",
    description: "A simple task manager for organizing daily work and tracking completed tasks.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"],
  },
  {
    id: 2,
    image: socialMediaImage,
    title: "Social Media Card",
    description: "A responsive social-media style post card interface built with reusable components.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"],
  },
  {
    id: 3,
    image: calculatorImage,
    title: "Calculator",
    description: "A clean calculator interface for performing common arithmetic operations.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    id: 4,
    image: clockImage,
    title: "Bharat Clock",
    description: "A live clock that displays Indian Standard Time and updates every second.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    id: 5,
    image: weatherImage,
    title: "Weather Update",
    description: "A weather interface designed to present current conditions and forecast information.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    id: 6,
    image: notesImage,
    title: "Notes App",
    description: "A simple notes interface for saving and organizing study or work notes.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
  },
];

export default projects;
