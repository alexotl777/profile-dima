import React, { useEffect, useState, useCallback } from "react";
import { supabase } from "../supabase";
import PropTypes from "prop-types";
import SwipeableViews from "react-swipeable-views";
import { useTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CardProject from "../components/CardProject";
import AOS from "aos";
import "aos/dist/aos.css";
import { AnimatePresence, motion } from "framer-motion";
import { normalizeProjects } from "../utils/project";
import {
  Award,
  Boxes,
  BrainCircuit,
  BriefcaseBusiness,
  ChevronRight,
  Code,
  CalendarDays,
  Database,
  Building2,
  GitBranch,
  GraduationCap,
  Layers3,
  Rabbit,
  Rocket,
  Server,
  TerminalSquare,
  TestTube2,
  Workflow,
  X,
} from "lucide-react";

const experienceItems = [
  {
    company: "Северсталь Диджитал",
    role: "Python разработчик",
    period: "Ноябрь 2023 — настоящее время",
    summary:
      "Высоконагруженные API на FastAPI, микросервисная архитектура, Kafka, PostgreSQL, ML/NLP/CV интеграции и production-эксплуатация.",
    stack: ["Python", "FastAPI", "Kafka", "PostgreSQL", "Redis", "Docker", "Golang"],
    highlights: [
      "Запускал микросервисные системы с нуля до production",
      "Делал API с нагрузкой 3000-3500 RPS и SLA 99%",
      "Оптимизировал внутренние библиотеки и тесты",
    ],
    details: [
      "Проектировал и доводил до production микросервисные системы для обработки метрик и медиаконтента.",
      "Строил event-driven пайплайны и REST API, интегрированные с Kafka, PostgreSQL и внутренними платформенными сервисами.",
      "Участвовал в NLP- и CV-проектах: обработка PDF/DOCX, видео и изображений, интеграции с ML-моделями и production-оборудованием.",
      "Занимался полным инженерным циклом: рефакторинг, документирование, тесты, CI/CD и DevOps-интеграции.",
    ],
    achievements: [
      "REST to Kafka pipeline: разработал высоконагруженный API для асинхронной доставки метрик и изображений в Apache Kafka с рабочей нагрузкой 3000-3500 RPS и SLA 99%.",
      "Оптимизация библиотеки метрик: ускорил внутреннюю Python-библиотеку примерно на 50% за счет профилирования, переработки буферизации и сериализации.",
      "CV pipeline для production: реализовал end-to-end обработку изображений высокого разрешения с throughput около 120 изображений в секунду на инстанс.",
      "ML API: сократил время ответа тяжелых инференсов примерно в 10 раз через оптимизацию параллелизма и фоновых процессов.",
      "S3 Cleaner на Golang: реализовал production-grade утилиту очистки S3/совместимого хранилища с обработкой 50 000+ объектов в секунду.",
      "Quality & Testing: ускорил тестовый набор примерно в 5 раз, довел покрытие до 80%+ и снизил число критичных багов в production.",
    ],
  },
  {
    company: "НИУ ВШЭ",
    role: "Разработчик web-приложений",
    period: "Июль 2023 — Октябрь 2023",
    summary:
      "Разработка CRM/ERP на Odoo Framework, работа с PostgreSQL, Docker, nginx и GitLab CI/CD.",
    stack: ["Python", "Odoo", "PostgreSQL", "Docker", "nginx", "GitLab CI/CD"],
    highlights: [
      "Писал новые модули и дорабатывал существующие",
      "Поддерживал Docker-развертывание и БД PostgreSQL",
      "Участвовал в code review и командной разработке",
    ],
    details: [
      "Разрабатывал и развивал CRM/ERP-систему для лаборатории на Odoo Framework.",
      "Работал с модульной архитектурой, багфиксами и командной разработкой по Git Flow.",
      "Поддерживал Docker-контейнеры проекта, серверное окружение и базу данных PostgreSQL.",
    ],
    achievements: [
      "Система использовалась примерно 120 сотрудниками и участниками лаборатории.",
      "Работал в связке с аналитиками, тестировщиками и разработчиками внутри командного цикла CI/CD.",
      "Проводил code review и поддерживал качество поставки в GitLab-процессах.",
    ],
  },
  {
    company: "Kwork / фриланс",
    role: "Программист-разработчик",
    period: "Май 2023 — Июнь 2023",
    summary:
      "Django-сайты, Telegram-боты, API для мобильных приложений, парсинг данных и OpenAI-интеграции.",
    stack: ["Python", "Django", "aiogram", "bs4", "OpenAI API", "PostgreSQL"],
    highlights: [
      "Разрабатывал сайты и API под задачи заказчиков",
      "Писал парсеры и backend-логику на Django",
      "Получил рейтинг 4.7 за качество и скорость ответа",
    ],
    details: [
      "Делал backend для сайтов и Telegram-ботов под задачи клиентов.",
      "Разрабатывал API для мобильных приложений и сервисов с парсингом данных из внешних источников.",
      "Интегрировал внешние API и автоматизировал контентные пайплайны для заказчиков.",
    ],
    achievements: [
      "Писал Django API, которые парсили источники, обрабатывали данные и сокращали время ручной работы заказчика примерно в 3 раза.",
      "Разработал многостраничный сайт на Django/Bootstrap с интеграцией YouTube API, мультиязычностью и 15+ HTTP-запросами.",
      "Получил рейтинг 4.7 за качество работы и скорость коммуникации.",
    ],
  },
  {
    company: "НИУ ВШЭ",
    role: "Intern Python Developer",
    period: "Январь 2023 — Апрель 2023",
    summary:
      "Telegram-боты, Django/DRF-сайты, PostgreSQL, Google Sheets, Docker, nginx и интеграции с внешними сервисами.",
    stack: ["Python", "Django", "DRF", "PostgreSQL", "Google Sheets", "Docker", "nginx"],
    highlights: [
      "Разработал бота для школы социальных наук",
      "Сделал Django/DRF-сайт для регистрации участников мероприятия",
      "Работал с фронтенд-разработчиками и тестированием через Postman",
    ],
    details: [
      "Поддерживал Telegram-бота с FAQ, отзывами, расписанием и интеграцией с Google Sheets.",
      "Разрабатывал сайт мероприятия на Django/DRF для регистрации, оплаты, трансфера и заселения.",
      "Взаимодействовал с дизайнерами, фронтенд-разработчиками и организаторами по требованиям и срокам.",
    ],
    achievements: [
      "Ботом пользовались около 100 человек, а сайт мероприятия привлек примерно 370 уникальных пользователей с целевыми действиями.",
      "Интегрировал Google Sheets, VK-бота и PostgreSQL в единый процесс обработки заявок и оплат.",
      "Поддерживал серверное размещение, тестирование и доставку обновлений вместе с командой.",
    ],
  },
];

const courseItems = [
  {
    title: "Алгоритмы и структуры данных",
    issuer: "VK Education",
    year: "2024",
    category: "Алгоритмы",
  },
  {
    title: "Разработка на Python. Продвинутый уровень",
    issuer: "Группа «Самолет»",
    year: "2024",
    category: "Python Backend",
  },
  {
    title: "GPT Week от Школы анализа данных",
    issuer: "Яндекс",
    year: "2023",
    category: "AI / LLM",
  },
  {
    title: "Базовый Python",
    issuer: "VK Education",
    year: "2023",
    category: "Python",
  },
  {
    title: "Веб-разработка для начинающих: HTML и CSS",
    issuer: "Stepik",
    year: "2021",
    category: "Web",
  },
];

const simpleIcon = (slug) => `https://cdn.simpleicons.org/${slug}`;

const stackItems = [
  { title: "Python", category: "Backend", description: "Основной язык для backend, automation и data-задач.", logo: simpleIcon("python"), icon: Code },
  { title: "Golang", category: "Backend", description: "Production utilities и throughput-oriented сервисы.", logo: simpleIcon("go"), icon: Rocket },
  { title: "FastAPI", category: "Backend", description: "Высоконагруженные REST API и микросервисы.", logo: simpleIcon("fastapi"), icon: Server },
  { title: "PostgreSQL", category: "Data", description: "Проектирование БД, SQL и ORM.", logo: simpleIcon("postgresql"), icon: Database },
  { title: "Apache Kafka", category: "Async", description: "Event-driven интеграции и асинхронные пайплайны.", logo: simpleIcon("apachekafka"), icon: Workflow },
  { title: "LLM", category: "AI", description: "Работа с большими языковыми моделями как инженерным инструментом.", icon: BrainCircuit },
  { title: "LangChain", category: "AI", description: "Оркестрация LLM-цепочек и интеграционных сценариев.", logo: simpleIcon("langchain"), icon: BrainCircuit },
  { title: "LangGraph", category: "AI", description: "Графовые пайплайны и stateful LLM workflow.", logo: simpleIcon("langgraph"), icon: Workflow },
  { title: "ClickHouse", category: "Data", description: "Колонночное хранилище и аналитические запросы.", logo: simpleIcon("clickhouse"), icon: Database },
  { title: "SQL", category: "Data", description: "Запросы, JOIN, оконные функции и проектирование БД.", icon: Database },
  { title: "C++", category: "Languages", description: "Системные и алгоритмические задачи.", logo: simpleIcon("cplusplus"), icon: Code },
  { title: "HTML", category: "Web", description: "Базовая разметка web-интерфейсов.", logo: simpleIcon("html5"), icon: Code },
  { title: "CSS", category: "Web", description: "Стилизация интерфейсов и layout.", logo: simpleIcon("css3"), icon: Layers3 },
  { title: "Git", category: "Tooling", description: "Версионирование, ветвление и командная разработка.", logo: simpleIcon("git"), icon: GitBranch },
  { title: "Docker", category: "DevOps", description: "Контейнеризация и воспроизводимые окружения.", logo: simpleIcon("docker"), icon: Boxes },
  { title: "Django", category: "Backend", description: "Web-приложения, админки и серверная логика.", logo: simpleIcon("django"), icon: Layers3 },
  { title: "Bash", category: "DevOps", description: "CLI-автоматизация и скрипты.", logo: simpleIcon("gnubash"), icon: TerminalSquare },
  { title: "Linux", category: "DevOps", description: "Серверное окружение и эксплуатация.", logo: simpleIcon("linux"), icon: TerminalSquare },
  { title: "pandas", category: "Data", description: "Обработка табличных данных и аналитические пайплайны.", logo: simpleIcon("pandas"), icon: Database },
  { title: "NumPy", category: "Data", description: "Работа с массивами и численными вычислениями.", logo: simpleIcon("numpy"), icon: Database },
  { title: "API", category: "Backend", description: "Проектирование и интеграция HTTP/REST интерфейсов.", icon: Server },
  { title: "Паттерны проектирования", category: "Architecture", description: "Структурирование кода и архитектурных решений.", icon: Boxes },
  { title: "Nginx", category: "DevOps", description: "Reverse proxy, раздача статики и конфигурация web-сервера.", logo: simpleIcon("nginx"), icon: Server },
  { title: "Agile", category: "Process", description: "Итеративная разработка и командные процессы.", icon: Workflow },
  { title: "Flask", category: "Backend", description: "Легковесные web-приложения и API.", logo: simpleIcon("flask"), icon: Server },
  { title: "Cron", category: "DevOps", description: "Планировщики и фоновые регламентные задачи.", icon: CalendarDays },
  { title: "Celery", category: "Async", description: "Фоновые задачи и распределенные worker-процессы.", logo: simpleIcon("celery"), icon: Workflow },
  { title: "RabbitMQ", category: "Async", description: "Брокер сообщений и очереди задач.", logo: simpleIcon("rabbitmq"), icon: Rabbit },
  { title: "Redis", category: "Async", description: "Кэширование, pub/sub и ускорение фоновых процессов.", logo: simpleIcon("redis"), icon: Rabbit },
  { title: "Pytest", category: "Quality", description: "Тестирование backend-сервисов и ускорение test-suite.", logo: simpleIcon("pytest"), icon: TestTube2 },
  { title: "unittest", category: "Quality", description: "Классический набор unit-тестов в Python.", icon: TestTube2 },
  { title: "CI/CD", category: "DevOps", description: "Сборка, тесты и доставка изменений.", icon: GitBranch },
  { title: "GitLab", category: "DevOps", description: "Репозитории, pipelines и review flow.", logo: simpleIcon("gitlab"), icon: GitBranch },
  { title: "GitHub Actions", category: "DevOps", description: "Автоматизация сборок, тестов и релизов.", logo: simpleIcon("githubactions"), icon: GitBranch },
  { title: "AWS S3", category: "Storage", description: "Object storage и интеграция с файлами и медиаданными.", logo: simpleIcon("amazons3"), icon: Boxes },
  { title: "Ceph", category: "Storage", description: "S3-совместимое хранилище и on-prem object storage.", logo: simpleIcon("ceph"), icon: Boxes },
  { title: "SQLAlchemy", category: "Backend", description: "ORM-слой и работа с моделями данных.", logo: simpleIcon("sqlalchemy"), icon: Database },
  { title: "Keycloak", category: "Security", description: "Identity management, auth и access control.", logo: simpleIcon("keycloak"), icon: Server },
];

const ToggleButton = ({ onClick, isShowingMore }) => (
  <button
    onClick={onClick}
    className="px-3 py-1.5 text-slate-300 hover:text-white text-sm font-medium transition-all duration-300 ease-in-out flex items-center gap-2 bg-white/5 hover:bg-white/10 rounded-md border border-white/10 hover:border-white/20 backdrop-blur-sm group relative overflow-hidden"
  >
    <span className="relative z-10 flex items-center gap-2">
      {isShowingMore ? "Свернуть" : "Показать еще"}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`transition-transform duration-300 ${isShowingMore ? "group-hover:-translate-y-0.5" : "group-hover:translate-y-0.5"}`}
      >
        <polyline points={isShowingMore ? "18 15 12 9 6 15" : "6 9 12 15 18 9"}></polyline>
      </svg>
    </span>
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-500/50 transition-all duration-300 group-hover:w-full"></span>
  </button>
);

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: { xs: 1, sm: 3 } }}>
          <Typography component="div">{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

const SectionCard = ({ icon: Icon, title, subtitle, meta, children, className = "", ...props }) => (
  <div className={`relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-2xl ${className}`} {...props}>
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-purple-500/10 opacity-70" />
    <div className="relative z-10">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-300 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-400/20">
              <Icon className="w-5 h-5" />
            </div>
            <span className="text-xs uppercase tracking-[0.25em] text-indigo-200/80">{meta}</span>
          </div>
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
        </div>
      </div>
      {children}
    </div>
  </div>
);

const ExperienceModal = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button
        type="button"
        aria-label="Закрыть"
        className="absolute inset-0 bg-[#030014]/85 backdrop-blur-md"
        onClick={onClose}
      />
      <motion.div
        className="relative z-10 w-full max-w-4xl overflow-hidden rounded-[28px] border border-white/10 bg-[#090915]/95 shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.18),transparent_35%)]" />
        <div className="relative z-10 flex max-h-[85vh] flex-col">
          <div className="sticky top-0 z-20 border-b border-white/8 bg-[#090915]/90 px-6 py-5 backdrop-blur-xl sm:px-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-indigo-200/80 mb-4">
                  <BriefcaseBusiness className="w-4 h-4" />
                  Опыт
                </div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-white">{item.role}</h3>
                <p className="text-base text-gray-300 mt-2">{item.company}</p>
                <p className="text-sm text-gray-500 mt-1">{item.period}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition-colors hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <p className="text-gray-300 leading-relaxed mb-6">{item.summary}</p>

                <div className="mb-6">
                  <p className="text-xs uppercase tracking-[0.22em] text-gray-500 mb-4">Чем занимался</p>
                  <div className="space-y-3">
                    {item.details.map((detail) => (
                      <div key={detail} className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-3">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400" />
                        <span className="text-sm sm:text-base text-gray-300 leading-relaxed">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-gray-500 mb-4">Подробные результаты</p>
                  <div className="space-y-3">
                    {item.achievements.map((achievement) => (
                      <div key={achievement} className="rounded-2xl border border-indigo-400/10 bg-indigo-500/[0.07] px-4 py-4">
                        <div className="flex items-start gap-3">
                          <ChevronRight className="w-4 h-4 mt-1 shrink-0 text-indigo-300" />
                          <span className="text-sm sm:text-base text-gray-300 leading-relaxed">{achievement}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div className="rounded-2xl border border-white/8 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-gray-500 mb-4">Ключевые результаты</p>
                  <div className="space-y-3">
                    {item.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-start gap-3">
                        <ChevronRight className="w-4 h-4 mt-0.5 shrink-0 text-indigo-300" />
                        <span className="text-sm text-gray-300">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/8 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-gray-500 mb-4">Стек на позиции</p>
                  <div className="flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1.5 text-sm text-indigo-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const StackLogo = ({ item }) => {
  const [imageFailed, setImageFailed] = useState(false);

  if (item.logo && !imageFailed) {
    return (
      <img
        src={item.logo}
        alt={`${item.title} logo`}
        className="h-8 w-8 object-contain"
        loading="lazy"
        onError={() => setImageFailed(true)}
      />
    );
  }

  return <item.icon className="h-7 w-7 text-white" />;
};

export default function FullWidthTabs() {
  const theme = useTheme();
  const [value, setValue] = useState(0);
  const [projects, setProjects] = useState([]);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const isMobile = window.innerWidth < 768;
  const initialItems = isMobile ? 4 : 6;

  useEffect(() => {
    AOS.init({
      once: false,
    });
  }, []);

  const fetchProjects = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("id", { ascending: false });

      if (error) throw error;

      const projectData = normalizeProjects(data || []);
      setProjects(projectData);
      localStorage.setItem("projects", JSON.stringify(projectData));
    } catch (error) {
      console.error("Error fetching projects from Supabase:", error.message);
    }
  }, []);

  useEffect(() => {
    const cachedProjects = localStorage.getItem("projects");
    if (cachedProjects) {
      setProjects(normalizeProjects(JSON.parse(cachedProjects)));
    }
    fetchProjects();
  }, [fetchProjects]);

  useEffect(() => {
    document.body.style.overflow = selectedExperience ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedExperience]);

  useEffect(() => {
    if (!selectedExperience) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedExperience(null);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [selectedExperience]);

  const displayedProjects = showAllProjects ? projects : projects.slice(0, initialItems);

  return (
    <div className="md:px-[10%] px-[5%] w-full sm:mt-0 mt-[3rem] bg-[#030014] overflow-hidden" id="Portofolio">
      <AnimatePresence>
        {selectedExperience ? (
          <ExperienceModal item={selectedExperience} onClose={() => setSelectedExperience(null)} />
        ) : null}
      </AnimatePresence>
      <div className="text-center pb-10" data-aos="fade-up" data-aos-duration="1000">
        <h2 className="inline-block text-3xl md:text-5xl font-bold text-center mx-auto text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
          <span
            style={{
              color: "#6366f1",
              backgroundImage: "linear-gradient(45deg, #6366f1 10%, #a855f7 93%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Опыт и проекты
          </span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2">
          Реальный коммерческий опыт, курсы и стек, с которыми я работаю как Python + Golang разработчик.
        </p>
      </div>

      <Box sx={{ width: "100%" }}>
        <AppBar
          position="static"
          elevation={0}
          sx={{
            bgcolor: "transparent",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "20px",
            position: "relative",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(139, 92, 246, 0.03) 0%, rgba(59, 130, 246, 0.03) 100%)",
              backdropFilter: "blur(10px)",
              zIndex: 0,
            },
          }}
          className="md:px-4"
        >
          <Tabs
            value={value}
            onChange={(_, newValue) => setValue(newValue)}
            textColor="secondary"
            indicatorColor="secondary"
            variant="fullWidth"
            sx={{
              minHeight: "70px",
              "& .MuiTab-root": {
                fontSize: { xs: "0.8rem", md: "1rem" },
                fontWeight: "600",
                color: "#94a3b8",
                textTransform: "none",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                padding: "20px 0",
                zIndex: 1,
                margin: "8px",
                borderRadius: "12px",
                minHeight: "unset",
                "&:hover": {
                  color: "#ffffff",
                  backgroundColor: "rgba(139, 92, 246, 0.1)",
                  transform: "translateY(-2px)",
                },
                "&.Mui-selected": {
                  color: "#fff",
                  background:
                    "linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2))",
                  boxShadow: "0 4px 15px -3px rgba(139, 92, 246, 0.2)",
                  "& .lucide": {
                    color: "#a78bfa",
                  },
                },
              },
              "& .MuiTabs-indicator": {
                height: 0,
              },
              "& .MuiTabs-flexContainer": {
                gap: "8px",
                flexWrap: { xs: "wrap", md: "nowrap" },
              },
            }}
          >
            <Tab icon={<BriefcaseBusiness className="mb-2 w-5 h-5 transition-all duration-300" />} label="Опыт" {...a11yProps(0)} />
            <Tab icon={<Code className="mb-2 w-5 h-5 transition-all duration-300" />} label="Проекты" {...a11yProps(1)} />
            <Tab icon={<Award className="mb-2 w-5 h-5 transition-all duration-300" />} label="Курсы" {...a11yProps(2)} />
            <Tab icon={<Boxes className="mb-2 w-5 h-5 transition-all duration-300" />} label="Стек" {...a11yProps(3)} />
          </Tabs>
        </AppBar>

        <SwipeableViews axis={theme.direction === "rtl" ? "x-reverse" : "x"} index={value} onChangeIndex={setValue}>
          <TabPanel value={value} index={0} dir={theme.direction}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {experienceItems.map((item, index) => (
                <div
                  key={`${item.company}-${item.role}`}
                  data-aos={index % 2 === 0 ? "fade-up-right" : "fade-up-left"}
                  data-aos-duration="1000"
                >
                  <SectionCard
                    icon={Building2}
                    title={item.role}
                    subtitle={item.company}
                    meta={item.period}
                    onClick={() => setSelectedExperience(item)}
                    className="cursor-pointer transition-transform duration-300 hover:-translate-y-1 hover:border-indigo-400/20 hover:bg-white/[0.07]"
                  >
                    <p className="text-gray-300 leading-relaxed mb-4">{item.summary}</p>
                    <div className="space-y-2">
                      {item.highlights.map((highlight) => (
                        <div key={highlight} className="flex items-start gap-2 text-sm text-gray-400">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"></span>
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-200">
                      Подробнее
                      <ChevronRight className="w-4 h-4 text-indigo-300" />
                    </div>
                  </SectionCard>
                </div>
              ))}
            </div>
          </TabPanel>

          <TabPanel value={value} index={1} dir={theme.direction}>
            {displayedProjects.length > 0 ? (
              <>
                <div className="container mx-auto flex justify-center items-center overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-5">
                    {displayedProjects.map((project, index) => (
                      <div
                        key={project.id || index}
                        data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                        data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
                      >
                        <CardProject
                          Img={project.Img}
                          Title={project.Title}
                          Description={project.Description}
                          Link={project.Link}
                          id={project.id}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                {projects.length > initialItems && (
                  <div className="mt-6 w-full flex justify-start">
                    <ToggleButton onClick={() => setShowAllProjects((prev) => !prev)} isShowingMore={showAllProjects} />
                  </div>
                )}
              </>
            ) : (
              <SectionCard
                icon={Code}
                title="Проекты в работе"
                subtitle="Секция подключена к Supabase"
                meta="Портфолио"
              >
                <p className="text-gray-300 leading-relaxed">
                  Карточки проектов берутся из базы. Как только добавим проекты в админке, они появятся здесь автоматически.
                </p>
              </SectionCard>
            )}
          </TabPanel>

          <TabPanel value={value} index={2} dir={theme.direction}>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {courseItems.map((course, index) => (
                <div
                  key={`${course.title}-${course.year}`}
                  data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                  data-aos-duration="1000"
                >
                  <SectionCard
                    icon={GraduationCap}
                    title={course.title}
                    subtitle={course.issuer}
                    meta={course.year}
                  >
                    <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-sm text-indigo-200">
                      <CalendarDays className="w-4 h-4" />
                      {course.category}
                    </div>
                  </SectionCard>
                </div>
              ))}
            </div>
          </TabPanel>

          <TabPanel value={value} index={3} dir={theme.direction}>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
              {stackItems.map((item, index) => (
                <div
                  key={item.title}
                  data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                  data-aos-duration="1000"
                >
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/20 hover:bg-white/[0.07]">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/8 via-transparent to-purple-500/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative z-10">
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/20">
                          <StackLogo item={item} />
                        </div>
                        <span className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-2.5 py-1 text-[11px] uppercase tracking-[0.22em] text-indigo-200/80">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="text-base font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabPanel>
        </SwipeableViews>
      </Box>
    </div>
  );
}
