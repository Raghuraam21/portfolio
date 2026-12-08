import projects from './projects'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Database,
  ChartNoAxesCombined,
  ChartPie,
  Code2,
  Table2,
  BarChart3,
  Activity
} from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-200">


{/* Navigation */}

<nav className="sticky top-0 z-50 bg-[#0b1120]/95 backdrop-blur-lg border-b border-slate-800">

  <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

    <a href="#home" className="text-2xl font-bold text-blue-400">
      RS.
    </a>

    {/* Desktop Navigation */}

    <div className="hidden md:flex items-center gap-7 text-sm text-slate-400">

      {['Home', 'About', 'Skills', 'Education', 'Projects', 'Resume'].map((item) => (
        <a
          key={item}
          href={`#${item.toLowerCase()}`}
          className="hover:text-blue-400 transition-colors"
        >
          {item}
        </a>
      ))}

      <a
        href="#contact"
        className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg"
      >
        Contact
      </a>

    </div>

    {/* Mobile Navigation */}

    <details className="md:hidden relative">

      <summary
        aria-label="Navigation menu"
        className="list-none cursor-pointer text-white text-3xl"
      >
        ☰
      </summary>

      <div className="absolute right-0 top-12 w-56 bg-[#111827] border border-slate-700 rounded-xl p-4 shadow-xl flex flex-col gap-4">

        {['Home', 'About', 'Skills', 'Education', 'Projects', 'Resume', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={(e) => {
              e.currentTarget.closest('details').open = false
            }}
            className="text-slate-300 hover:text-blue-400 px-3 py-2 rounded-lg hover:bg-slate-800"
          >
            {item}
          </a>
        ))}

      </div>

    </details>

  </div>

</nav>



      {/* Homepage */}
      <section id="home" className="relative overflow-hidden">

        <div className="absolute top-20 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-6 py-20 min-h-[75vh] grid lg:grid-cols-2 gap-16 items-center">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-blue-400 font-medium tracking-widest mb-5">
              HELLO, I'M
            </p>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-5">
              Raghuraam S P<span className="text-blue-400">.</span>
            </h1>

            <h2 className="text-2xl md:text-3xl font-medium text-slate-400 mb-6">
              Aspiring Data Analyst
            </h2>

            <p className="text-lg text-slate-400 leading-relaxed">
              Passionate about transforming raw data into meaningful
              insights through data analysis, visualization and
              problem-solving.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <a
                href="#projects"
                className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition"
              >
                Explore My Work <ArrowRight size={18} />
              </a>

              <a
                href="#about"
                className="border border-slate-700 hover:border-blue-400 px-6 py-3 rounded-lg transition"
              >
                About Me
              </a>
            </div>
          </motion.div>

          {/* Analytics Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-slate-900/80 border border-slate-700/60 rounded-2xl p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="bg-blue-500/10 p-3 rounded-xl">
                  <BarChart3 className="text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">
                    Analytics
                  </h3>
                  <p className="text-xs text-slate-500">
                    Data visualization concept
                  </p>
                </div>
              </div>

              <Activity className="text-blue-400" size={20} />
            </div>

            {/* Decorative Chart */}
            <div
              aria-hidden="true"
              className="flex items-end justify-between gap-3 h-40 border-b border-slate-700 pb-2"
            >
              {[35, 55, 45, 75, 60, 85, 100].map((height, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{
                    duration: 0.8,
                    delay: 0.3 + index * 0.08
                  }}
                  className="flex-1 bg-gradient-to-t from-blue-800 to-blue-400 rounded-t-md"
                />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              {[
                { name: 'SQL', icon: Database, desc: 'Data Querying' },
                { name: 'Power BI', icon: ChartPie, desc: 'Visualization' },
                { name: 'Python', icon: Code2, desc: 'Data Processing' },
                { name: 'Excel', icon: Table2, desc: 'Data Analysis' }
              ].map(({ name, icon: Icon, desc }) => (
                <div
                  key={name}
                  className="bg-[#0b1120] border border-slate-800 rounded-xl p-4 hover:border-blue-500/50 transition"
                >
                  <Icon className="text-blue-400 mb-3" size={22} />
                  <h4 className="text-white font-medium">{name}</h4>
                  <p className="text-xs text-slate-500 mt-1">{desc}</p>
                </div>
              ))}
            </div>

            <p className="text-center text-xs text-slate-500 mt-6 tracking-widest">
              DATA · ANALYSIS · INSIGHTS
            </p>
          </motion.div>
        </div>
      </section>

{/* About */}
<section
  id="about"
  className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-800"
>
  <h2 className="text-3xl font-bold text-white mb-5">
    About Me
  </h2>

  <div className="text-slate-400 max-w-3xl leading-relaxed space-y-4">

    <p>
      I'm a Computer Science and Engineering graduate from
      Ramaiah University of Applied Sciences, with a strong
      interest in Data Analytics and Business Intelligence.
    </p>

    <p>
      I enjoy working with data, uncovering patterns and
      transforming raw information into meaningful insights
      using SQL, Python, Excel and Power BI. I'm passionate
      about problem-solving, continuous learning and building
      practical data-driven solutions.
    </p>

  </div>
</section>


      {/* Skills */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white mb-3">
          Technical Skills
        </h2>

        <p className="text-slate-400 mb-8">
          Tools and technologies I'm developing my expertise in.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'SQL', icon: Database },
            { name: 'Python', icon: Code2 },
            { name: 'Power BI', icon: ChartPie },
            { name: 'Excel', icon: Table2 }
          ].map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500/50 hover:-translate-y-1 transition-all"
            >
              <Icon size={30} className="text-blue-400 mb-4" />
              <h3 className="text-lg text-white font-medium">{name}</h3>
            </div>
          ))}
        </div>
      </section>


{/* Education */}
<section
  id="education"
  className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-800"
>
  <h2 className="text-3xl font-bold text-white mb-3">
    Education
  </h2>

  <p className="text-slate-400 mb-8">
    My academic background.
  </p>

  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-blue-500/50 transition">

    <div className="flex flex-wrap justify-between items-start gap-6">

      <div>
        <p className="text-blue-400 text-sm font-medium mb-3">
          BACHELOR OF TECHNOLOGY
        </p>

        <h3 className="text-2xl font-semibold text-white mb-2">
          Computer Science and Engineering
        </h3>

        <p className="text-slate-400">
          Ramaiah University of Applied Sciences
        </p>

        <p className="text-slate-500 text-sm mt-2">
          Bengaluru, India
        </p>
      </div>

      <div className="flex flex-col gap-3">

        <span className="bg-blue-500/10 text-blue-400 px-4 py-2 rounded-lg text-sm text-center">
          2022 - 2026
        </span>

        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl px-5 py-3 text-center">
          <p className="text-slate-400 text-xs mb-1">
            Average SGPA
          </p>

          <p className="text-2xl font-bold text-blue-400">
            7.7 / 10
          </p>
        </div>

      </div>

    </div>

    {/* Relevant Coursework */}

    <div className="mt-8 pt-6 border-t border-slate-800">

      <h4 className="text-white font-semibold mb-4">
        Relevant Coursework
      </h4>

      <div className="flex flex-wrap gap-3">

        {[
          'Database Systems',
          'Probability and Statistics',
          'Data Mining',
          'Python and Data Structures',
          'NoSQL, Big Data and Spark',
          'Artificial Intelligence'
        ].map((subject) => (
          <span
            key={subject}
            className="bg-blue-500/10 border border-blue-500/20 text-blue-400 px-4 py-2 rounded-lg text-sm"
          >
            {subject}
          </span>
        ))}

      </div>

    </div>

  </div>
</section>

{/* Beyond Academics */}
<section
  id="beyond-academics"
  className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-800"
>
  <h2 className="text-3xl font-bold text-white mb-3">
    Beyond Academics
  </h2>

  <p className="text-slate-400 mb-8">
    A little more about me beyond technical skills.
  </p>

  <div className="grid md:grid-cols-2 gap-6">

    {/* Languages */}
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-blue-500/50 transition">

      <h3 className="text-xl font-semibold text-white mb-6">
        Languages
      </h3>

      {[
        ['English', 'Read, Write & Speak'],
        ['Tamil', 'Read, Write & Speak'],
        ['Telugu', 'Spoken'],
        ['Kannada', 'Spoken'],
        ['Hindi', 'Spoken'],
        ['Malayalam', 'Comprehension']
      ].map(([language, proficiency]) => (
        <div
          key={language}
          className="flex flex-wrap justify-between items-center gap-2 py-3 border-b border-slate-800 last:border-0"
        >
          <span className="text-slate-200 font-medium">
            {language}
          </span>

          <span className="text-blue-400 text-sm">
            {proficiency}
          </span>
        </div>
      ))}

    </div>

    {/* Extracurricular Activities */}
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-blue-500/50 transition">

      <h3 className="text-xl font-semibold text-white mb-6">
        Extracurricular Activities
      </h3>

      <div className="mb-6">

        <h4 className="text-lg font-semibold text-white mb-2">
          Basketball
        </h4>

        <p className="text-blue-400 text-sm mb-3">
          College-Level Player
        </p>

        <p className="text-slate-400 leading-relaxed">
          Represented my college basketball team,
          developing teamwork, discipline and
          competitive spirit.
        </p>

      </div>

      <div className="border-t border-slate-800 pt-6">

        <h4 className="text-lg font-semibold text-white mb-2">
          Badminton
        </h4>

        <p className="text-blue-400 text-sm mb-3">
          Club-Level Tournament Participant
        </p>

        <p className="text-slate-400 leading-relaxed">
          Actively play badminton and participate
          in club-level tournaments, demonstrating
          dedication and sportsmanship.
        </p>

      </div>

    </div>

  </div>
</section>


{/* Resume */}
<section
  id="resume"
  className="max-w-6xl mx-auto px-6 py-16"
>
  <div className="bg-gradient-to-r from-slate-900 to-blue-950/40 border border-slate-800 rounded-2xl p-8 md:p-10 flex flex-wrap justify-between items-center gap-6">

    <div>
      <h2 className="text-3xl font-bold text-white mb-3">
        My Resume
      </h2>

      <p className="text-slate-400 max-w-lg">
        My professional resume is currently being updated
        and will be available here soon.
      </p>
    </div>

    <span className="bg-slate-800 border border-slate-700 text-slate-400 px-6 py-3 rounded-lg">
      Resume Coming Soon
    </span>

  </div>
</section>


{/* Projects */}
<section id="projects" className="max-w-6xl mx-auto px-6 py-20">

  <h2 className="text-3xl font-bold text-white mb-3">
    Featured Projects
  </h2>

  <p className="text-slate-400 mb-8">
    Exploring real-world problems through data analytics.
  </p>

  {projects.length === 0 ? (
    <div className="border border-dashed border-slate-700 rounded-2xl p-12 text-center">
      <ChartNoAxesCombined
        size={40}
        className="mx-auto text-blue-400 mb-4"
      />

      <h3 className="text-xl text-white mb-2">
        Projects Coming Soon
      </h3>

      <p className="text-slate-400">
        Currently building hands-on data analytics projects.
      </p>
    </div>
  ) : (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <div
          key={project.title}
          className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-blue-500/50 hover:-translate-y-1 transition-all"
        >
          {project.image && (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
          )}

          <div className="p-6">
            <h3 className="text-xl font-semibold text-white mb-3">
              {project.title}
            </h3>

            <p className="text-slate-400 text-sm mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="bg-blue-500/10 text-blue-400 text-xs px-3 py-1 rounded-full"
                >
                  {tool}
                </span>
              ))}
            </div>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 flex items-center gap-2"
              >
                View Project <ArrowRight size={16} />
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  )}
</section>

{/* Contact */}
<section
  id="contact"
  className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-800"
>
  <div className="text-center max-w-3xl mx-auto">

    <p className="text-blue-400 text-sm tracking-widest mb-4">
      GET IN TOUCH
    </p>

    <h2 className="text-4xl font-bold text-white mb-5">
      Let's Connect
    </h2>

    <p className="text-slate-400 leading-relaxed mb-10">
      I'm open to entry-level opportunities in data analytics
      and business intelligence. Feel free to reach out
      for opportunities, collaborations or professional networking.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

      {[
        {
          name: 'Email',
          description: 'Send me a message',
          link: 'mailto:raghuraamsridhar45@gmail.com'
        },
        {
          name: 'LinkedIn',
          description: 'Connect with me',
          link: 'https://www.linkedin.com/in/raghuraam-s-p-1b0961348'
        },
        {
          name: 'GitHub',
          description: 'Explore my work',
          link: 'https://github.com/Raghuraam21'
        }
      ].map(({ name, description, link }) => (
        <a
          key={name}
          href={link}
          target={name === 'Email' ? undefined : '_blank'}
          rel="noopener noreferrer"
          className="group bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500/60 hover:-translate-y-1 transition-all duration-300"
        >
          <h3 className="text-white text-lg font-medium group-hover:text-blue-400">
            {name}
          </h3>

          <p className="text-slate-400 text-sm mt-2">
            {description}
          </p>

          <span className="inline-block text-blue-400 text-xl mt-4">
            ↗
          </span>
        </a>
      ))}

    </div>
  </div>
</section>

<footer className="border-t border-slate-800 py-8 px-6 text-center">
  <p className="text-slate-400 text-sm">
    © {new Date().getFullYear()} Raghuraam S P.
    All rights reserved.
  </p>
  <p className="text-slate-500 text-xs mt-2">
    Built with React & Tailwind CSS
  </p>
</footer>

    </div>
  )
}

export default App
