import { FiGlobe, FiShoppingBag, FiUser } from "react-icons/fi";

const courses = [
  {
    tag: "Bestseller",
    title: "Ultimate Web Development Bootcamp 2025",
    instructor: "Tammi Allison",
    rating: "4.9",
    reviews: "2,840",
    price: "$89.99",
    oldPrice: "$199.99",
    image: "https://jessup.edu/wp-content/uploads/2023/12/How-to-Become-a-Web-Developer.jpg",
  },
  {
    tag: "Top Rated",
    title: "UI/UX Design Pro (Figma + Adobe XD)",
    instructor: "Micheal Cabot",
    rating: "4.8",
    reviews: "6,280",
    price: "$69.99",
    oldPrice: "$149.99",
    image: "https://www.yujdesigns.com/wp-content/uploads/2026/05/UI-VS-UX-banner.webp",
  },
  {
    tag: "Creative",
    title: "Game Development with Unity and C#",
    instructor: "Fannie Sargent",
    rating: "4.9",
    reviews: "2,840",
    price: "$84.99",
    oldPrice: "$149.99",
    image: "https://images.ctfassets.net/aq13lwl6616q/6P1iFMP75arTPl4GlE0q4a/9cd9e629acf83422874b9bea11293de7/Course_Thumbnail_-_Unity__3D_Game_Development__4_.jpg",
  },
  {
    tag: "Hot",
    title: "Digital Marketing & Growth Hacking",
    instructor: "Dennis Churchwell",
    rating: "4.6",
    reviews: "10,320",
    price: "$59.99",
    oldPrice: "$129.99",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHKaQIX7HA6ODCcXf7SMxQeFGfEiprFVQU1rVr1c_-ebz-oWRdaMZLxuc&s=10",
  },
  {
    tag: "Expert",
    title: "Cloud Computing (AWS + Azure)",
    instructor: "Marcus Bennett",
    rating: "4.8",
    reviews: "3,190",
    price: "$74.99",
    oldPrice: "$159.99",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyb7QNiS4kLSHC1q6_Fc8zDYB6k-9UuENp5kztiv19mFkilTDckeFy6qM&s=10",
  },
  {
    tag: "High Demand",
    title: "Financial Analysis and Investment",
    instructor: "Priya Sharma",
    rating: "4.7",
    reviews: "4,510",
    price: "$64.99",
    oldPrice: "$139.99",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxRv6OLV9XFc2VxsEZ4_3Qy4hEjJWHp8T1QEzQYS6XSudma9tVRpSBwmY&s=10",
  },
  {
    tag: "Popular",
    title: "English Speaking and Communication",
    instructor: "Olivia Carter",
    rating: "4.9",
    reviews: "5,760",
    price: "$49.99",
    oldPrice: "$109.99",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBQBnK0_mUK18LBUBwfG_kqXY60FFnwBjYczv9tZJRN5_4wgUs6vb6SNU&s=10",
  },
  {
    tag: "Best for career",
    title: "Product Management: Zero to Hero",
    instructor: "James Whitaker",
    rating: "4.8",
    reviews: "3,940",
    price: "$79.99",
    oldPrice: "$169.99",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwHMNf0BY54QPOPYPxCs5LVWMCqS-cBg6aoXQfbhlgR8zoXKiEMGILjWz1&s=10",
  },
];

const footerGroups = [
  { heading: "Explore", links: ["About Us", "Careers", "Instructor", "Events"] },
  {
    heading: "Support",
    links: ["Help Center", "Contact Us", "Pricing", "Community"],
  },
  {
    heading: "Legal",
    links: ["Privacy Policy", "Terms & Conditions"],
  },
];

function Brand({ inverse = false }) {
  return (
    <a
      href="#top"
      className="flex shrink-0 items-center"
      aria-label="Lerntix home"
    >
      <img
        src="https://lerntix-html.vercel.app/assets/img/logo.svg"
        alt="Lerntix"
        className={inverse ? "h-12 w-auto" : "h-10 w-auto"}
      />
    </a>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
      <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function NavDropdown({ label, items, active = false }) {
  return (
    <details className="group relative">
      <summary
        className={`flex cursor-pointer list-none items-center gap-1.5 ${
          active ? "font-semibold text-violet-600" : "text-slate-600"
        }`}
      >
        {label}
        <svg
          viewBox="0 0 16 16"
          className="h-3.5 w-3.5 transition-transform group-open:rotate-180"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="m4 6 4 4 4-4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
        </svg>
      </summary>
      <div className="absolute left-0 top-full z-30 mt-3 min-w-48 rounded-lg border border-slate-100 bg-white py-2 shadow-lg shadow-slate-900/10">
        {items.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="block whitespace-nowrap px-4 py-2.5 text-sm text-slate-600 transition hover:bg-violet-50 hover:text-violet-600"
          >
            {item.label}
          </a>
        ))}
      </div>
    </details>
  );
}

function Header() {
  return (
    <header id="top" className="border-b border-slate-100 bg-white">
      <div className="mx-auto flex min-h-[78px] max-w-[1600px] items-center gap-6 px-5 py-3 lg:px-8">
        <Brand />
        <div className="hidden text-sm xl:block">
          <NavDropdown
            label="Explore"
            items={[
              { label: "Trending Courses", href: "#courses" },
              { label: "View All Courses", href: "#courses" },
            ]}
          />
        </div>
        <label className="hidden h-12 max-w-[380px] flex-1 items-center gap-3 rounded border border-slate-200 px-4 text-slate-400 md:flex">
          <SearchIcon />
          <input
            aria-label="Search courses"
            className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            placeholder="What are you looking for..."
          />
        </label>
        <nav className="ml-auto hidden items-center gap-6 text-[15px] text-slate-600 lg:flex">
          <NavDropdown
            label="Home"
            active
            items={[
              { label: "Home", href: "#top" },
              { label: "Trending Courses", href: "#courses" },
            ]}
          />
          <NavDropdown
            label="Courses"
            items={[
              { label: "Trending Courses", href: "#courses" },
              { label: "View All Courses", href: "#courses" },
            ]}
          />
          <NavDropdown
            label="Pages"
            items={[
              { label: "About Us", href: "#footer" },
              { label: "Contact", href: "#footer" },
            ]}
          />
          <NavDropdown
            label="AI Tutor"
            items={[{ label: "Explore Courses", href: "#courses" }]}
          />
          <NavDropdown
            label="Blog"
            items={[{ label: "Learning Resources", href: "#footer" }]}
          />
          <NavDropdown
            label="Shop"
            items={[{ label: "Browse Courses", href: "#courses" }]}
          />
          <a href="#footer">Contact</a>
        </nav>
        <button
          className="ml-auto flex h-14 w-14 items-center justify-center rounded bg-violet-50 text-violet-600 lg:ml-0"
          aria-label="Shopping bag"
        >
          <FiShoppingBag size={18} aria-hidden="true" />
        </button>
        <button className="flex h-14 items-center gap-2 rounded bg-violet-600 px-5 text-sm font-bold text-white">
          Login <FiUser size={18} aria-hidden="true" />
        </button>
        <button
          className="hidden h-14 w-14 items-center justify-center rounded border border-slate-200 text-slate-900 md:flex"
          aria-label="Change language"
        >
          <FiGlobe size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="px-5 pb-3 md:hidden">
        <label className="flex h-11 items-center gap-3 rounded border border-slate-200 px-3 text-slate-400">
          <SearchIcon />
          <input
            aria-label="Search courses"
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            placeholder="What are you looking for..."
          />
        </label>
      </div>
    </header>
  );
}

function CourseArtwork({ course }) {
  return (
    <div className="aspect-[1.78] overflow-hidden rounded-[18px] bg-slate-100">
      <img
        src={course.image}
        alt={`${course.title} course thumbnail`}
        className="h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function CourseCard({ course }) {
  return (
    <article className="group relative rounded-[22px] border border-stone-200 bg-white p-4 transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-900/5">
      <span className="absolute left-6 top-6 z-10 rounded-full bg-violet-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm">
        {course.tag}
      </span>
      <CourseArtwork course={course} />
      <h2 className="mt-4 min-h-[52px] text-[18px] font-semibold leading-[1.4] text-slate-900">
        {course.title}
      </h2>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm text-slate-500">
        <span>{course.instructor}</span>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <span className="text-base text-amber-500" aria-hidden="true">
            ★
          </span>
          <span className="text-slate-700">{course.rating}</span>
          <span>({course.reviews})</span>
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span className="text-xl font-bold text-violet-600">{course.price}</span>
        <span className="text-sm text-slate-400 line-through">{course.oldPrice}</span>
      </div>
    </article>
  );
}

function TrendingCourses() {
  return (
    <main id="courses" className="mx-auto max-w-[1420px] px-5 py-10 md:px-8 md:py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-[32px]">
            Trending Courses
          </h1>
          <p className="mt-2 text-base text-slate-500 md:text-[17px]">
            Join thousands of learners — most popular, highest-rated &amp; freshly
            updated content.
          </p>
        </div>
        <a
          className="mb-1 inline-flex items-center gap-3 font-semibold text-slate-800 transition hover:text-violet-600"
          href="#courses"
        >
          View All Courses <span aria-hidden="true">›</span>
        </a>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {courses.map((course) => (
          <CourseCard key={course.title} course={course} />
        ))}
      </div>
    </main>
  );
}

function Footer() {
  return (
    <footer id="footer" className="bg-[#182957] text-white">
      <div className="mx-auto max-w-[1420px] px-5 pb-6 pt-12 md:px-8 md:pt-14">
        <div className="grid gap-10 pb-9 sm:grid-cols-2 lg:grid-cols-[minmax(320px,1.8fr)_repeat(3,minmax(130px,1fr))] lg:gap-14">
          <div className="max-w-[440px]">
            <Brand inverse />
            <p className="mt-2 text-[17px] leading-[1.75] text-white/95">
              Unlock your potential with next-gen learning. AI-powered courses,
              certificates, and a thriving community.
            </p>
          </div>
          {footerGroups.map((group) => (
            <div key={group.heading}>
              <h2 className="mb-5 text-sm font-bold uppercase">{group.heading}</h2>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <a className="font-semibold transition hover:text-violet-300" href="#footer">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-5 border-t border-white/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">© 2026 Lerntix. All Rights Reserved.</p>
          <div className="flex items-center gap-6 text-lg font-bold" aria-label="Social links">
            <a href="#footer" aria-label="Facebook">f</a>
            <a href="#footer" aria-label="Discord">◉</a>
            <a href="#footer" aria-label="X">𝕏</a>
            <a href="#footer" aria-label="GitHub">◉</a>
            <a href="#footer" aria-label="Dribbble">◎</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <TrendingCourses />
      <Footer />
      <a
        href="#top"
        aria-label="Back to top"
        className="fixed bottom-6 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 text-2xl text-white shadow-lg transition hover:bg-violet-700"
      >
        ↑
      </a>
    </>
  );
}

export default App;
