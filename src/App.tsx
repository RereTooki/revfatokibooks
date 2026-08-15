import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  GraduationCap,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  Sparkles,
  X,
} from "lucide-react";

type Book = {
  id: number;
  title: string;
  eyebrow: string;
  front: string;
  back: string;
  visual: string;
  description: string;
  longDescription: string;
  themes: string[];
  endorsement?: {
    quote: string;
    person: string;
  };
};

const books: Book[] = [
  {
    id: 1,
    title: "The Mighty Hand of God",
    eyebrow: "Victory over shame & reproach",
    front: "/images/book1front.jpeg",
    back: "/images/book1back.jpeg",
    visual: "from-[#1c0b08] via-[#5b1c13] to-[#b44922]",
    description:
      "A hope-filled reminder that God’s power can calm life’s storms, remove shame and lead believers into victory.",
    longDescription:
      "The Mighty Hand of God speaks to anyone facing shame, reproach or an overwhelming storm. Drawing on people in Scripture who experienced God’s intervention, it points readers to the One whose authority makes the difference in every situation—and offers confidence that His hand still brings courage, restoration and victory.",
    themes: ["God’s power", "Restoration", "Victory"],
    endorsement: {
      quote:
        "He points his readers to God, the only authentic source of power.",
      person: "Revd. Jacob Alabi Aremu, Ph.D.",
    },
  },
  {
    id: 2,
    title: "Mercy at Work",
    eyebrow: "Forgiveness, grace & a fresh beginning",
    front: "/images/book2front.jpeg",
    back: "/images/book2back.jpeg",
    visual: "from-[#0a1718] via-[#152326] to-[#9f3727]",
    description:
      "An invitation to see beyond the past and recognise the mercy of God at work in every new beginning.",
    longDescription:
      "Mercy at Work centres on the compassion of God: mercy that does not define a person by yesterday, mercy that forgives shortcomings, and mercy that makes a fresh life possible. It encourages readers to receive grace with gratitude and to move forward with renewed purpose.",
    themes: ["Mercy", "Forgiveness", "Destiny"],
    endorsement: {
      quote:
        "“Mercy at Work” is a must-read for anybody who wants to fulfil his destiny.",
      person: "Deacon Olufemi Okunade",
    },
  },
  {
    id: 3,
    title: "Faith that Overcomes",
    eyebrow: "Steadfast faith through life’s challenges",
    front: "/images/book3front.jpeg",
    back: "/images/book3back.jpeg",
    visual: "from-[#17354a] via-[#266b87] to-[#c5a653]",
    description:
      "Practical encouragement for keeping your eyes on God when circumstances seem to stand against faith.",
    longDescription:
      "Faith that Overcomes explores the practical circumstances that oppose faith and the challenges that reveal what is within us. Chapter by chapter, it encourages readers to stay focused on the perfect work of God and to grow into a faith that remains steady under pressure.",
    themes: ["Faith", "Perseverance", "Courage"],
    endorsement: {
      quote:
        "The author identifies practical circumstances that oppose faith and points readers to the perfect work of God.",
      person: "Revd. Dr. Kayode Opadeji",
    },
  },
  {
    id: 4,
    title: "Today Determines Tomorrow",
    eyebrow: "Purposeful choices for a better future",
    front: "/images/book4front.jpeg",
    back: "/images/book4back.jpeg",
    visual: "from-[#08291e] via-[#1e5732] to-[#8b9c39]",
    description:
      "A practical call to live today with purpose, because tomorrow is shaped by the choices we make now.",
    longDescription:
      "Today Determines Tomorrow draws attention to the quiet power of the present. It challenges readers to take responsibility for today’s decisions, habits and opportunities, showing how purposeful action now can prepare the ground for a stronger and more fruitful future.",
    themes: ["Purpose", "Choices", "Growth"],
  },
];

const navItems = [
  { label: "Books", href: "#books" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const phoneNumber = "+2348033946035";
const displayPhone = "+234 803 394 6035";
const emailAddress = "fatoki05@yahoo.com";

function orderLink(title?: string) {
  const message = title
    ? `Hello Rev. Fatoki, I would like to get a copy of “${title}”.`
    : "Hello Rev. Fatoki, I would like to know more about your books.";

  return `https://wa.me/${phoneNumber.replace("+", "")}?text=${encodeURIComponent(message)}`;
}

function BookModal({ book, onClose }: { book: Book; onClose: () => void }) {
  const [coverSide, setCoverSide] = useState<"front" | "back">("front");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-dialog-title"
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) onClose();
      }}
    >
      <div className="modal-enter relative max-h-[94svh] w-full max-w-5xl overflow-y-auto rounded-t-[2rem] bg-paper shadow-2xl sm:rounded-[2rem]">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-full border border-white/20 bg-ink/80 text-white transition hover:rotate-6 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:right-6 sm:top-6"
          aria-label="Close book details"
        >
          <X size={20} />
        </button>

        <div className="grid lg:grid-cols-[0.88fr_1.12fr]">
          <div
            className={`relative min-h-[460px] overflow-hidden bg-gradient-to-br ${book.visual} p-7 sm:min-h-[600px] sm:p-12`}
          >
            <div className="absolute -left-20 top-12 size-64 rounded-full border border-white/15" />
            <div className="absolute -bottom-16 -right-10 size-72 rounded-full border border-white/10" />
            <div className="relative flex h-full flex-col">
              <div className="mb-6 flex gap-2" aria-label="Choose cover side">
                {(["front", "back"] as const).map((side) => (
                  <button
                    key={side}
                    type="button"
                    onClick={() => setCoverSide(side)}
                    className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] transition ${
                      coverSide === side
                        ? "bg-white text-ink"
                        : "border border-white/25 text-white hover:bg-white/10"
                    }`}
                  >
                    {side} cover
                  </button>
                ))}
              </div>

              <div className="grid flex-1 place-items-center">
                <img
                  key={coverSide}
                  src={coverSide === "front" ? book.front : book.back}
                  alt={`${coverSide} cover of ${book.title}`}
                  className={`cover-swap max-h-[440px] w-auto max-w-full object-contain shadow-[0_28px_60px_rgba(0,0,0,0.38)] ${
                    coverSide === "front" ? "rounded-sm" : "rounded-md"
                  }`}
                />
              </div>
              <p className="mt-6 text-center text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
                Original published cover
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">
            <span className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-gold">
              Book {String(book.id).padStart(2, "0")}
            </span>
            <h2
              id="book-dialog-title"
              className="font-display text-4xl font-semibold leading-[0.96] text-ink sm:text-6xl"
            >
              {book.title}
            </h2>
            <p className="mt-5 font-semibold text-emerald">{book.eyebrow}</p>
            <p className="mt-6 text-[1.04rem] leading-8 text-slate-600">
              {book.longDescription}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {book.themes.map((theme) => (
                <span
                  key={theme}
                  className="rounded-full border border-ink/10 bg-white px-4 py-2 text-xs font-bold text-ink"
                >
                  {theme}
                </span>
              ))}
            </div>

            {book.endorsement && (
              <div className="mt-8 border-l-2 border-gold pl-5">
                <p className="font-display text-xl font-medium italic leading-7 text-ink">
                  “{book.endorsement.quote}”
                </p>
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.13em] text-slate-500">
                  {book.endorsement.person}
                </p>
              </div>
            )}

            <a
              href={orderLink(book.title)}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex w-fit items-center gap-3 rounded-full bg-ink px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-emerald focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Ask about this book
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  return (
    <div className="min-h-screen overflow-x-hidden bg-paper text-ink">
      <a
        href="#main-content"
        className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/5 bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          <a
            href="#top"
            className="group flex items-center gap-3"
            aria-label="Rev. Fatoki home"
          >
            <span className="grid size-10 place-items-center rounded-full bg-ink text-gold transition group-hover:rotate-6">
              <BookOpen size={19} strokeWidth={1.8} />
            </span>
            <span>
              <span className="block font-display text-xl font-semibold leading-none">
                Rev. Fatoki
              </span>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.22em] text-slate-500">
                Author · Counsellor
              </span>
            </span>
          </a>

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link text-sm font-semibold text-ink/70 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={orderLink()}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-emerald md:inline-flex"
          >
            Get a copy
            <ArrowRight size={16} />
          </a>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-ink/10 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <nav
            id="mobile-menu"
            className="border-t border-ink/10 bg-paper px-5 py-6 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-[1440px] flex-col">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-ink/10 py-4 font-display text-2xl font-semibold"
                >
                  {item.label}
                  <ChevronRight size={18} className="text-gold" />
                </a>
              ))}
              <a
                href={orderLink()}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-4 text-sm font-bold text-white"
              >
                Enquire on WhatsApp
                <MessageCircle size={17} />
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content">
        <section
          id="top"
          className="hero-grid relative flex min-h-[880px] items-center overflow-hidden pb-24 pt-32 lg:min-h-screen lg:pb-16 lg:pt-24"
        >
          <div className="absolute left-[-10rem] top-28 size-[26rem] rounded-full border border-gold/15" />
          <div className="absolute bottom-10 right-[-8rem] size-[28rem] rounded-full bg-emerald/5 blur-3xl" />
          <div className="mx-auto grid w-full max-w-[1440px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[0.94fr_1.06fr] lg:gap-8 lg:px-14">
            <div className="relative z-10 max-w-2xl hero-copy">
              {/* <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/60 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald shadow-sm">
                <Sparkles size={14} className="text-gold hidden" />
                Faith-filled books for purposeful living
              </div> */}
              <h1 className="text-balance font-display text-[clamp(3.75rem,7.7vw,7.3rem)] font-semibold leading-[0.82] tracking-[-0.055em] text-ink">
                Read with faith.
                <span className="mt-2 block font-normal italic text-emerald">
                  Live transformed.
                </span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl sm:leading-9">
                Discover four encouraging books by Rev. Fatoki Sunday O.—written
                to strengthen faith, renew hope and offer practical wisdom for
                everyday life.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#books"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-ink px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-emerald focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  Explore the collection
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/50 px-7 py-4 text-sm font-bold transition hover:border-gold hover:bg-white"
                >
                  Meet the author
                </a>
              </div>

              <div className="mt-12 hidden max-w-xl grid-cols-3 border-y border-ink/10 py-5 sm:grid">
                <div>
                  <strong className="block font-display text-3xl font-semibold">
                    04
                  </strong>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                    Published books
                  </span>
                </div>
                <div className="border-x border-ink/10 px-5">
                  <strong className="block font-display text-3xl font-semibold">
                    1
                  </strong>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                    Enduring message
                  </span>
                </div>
                <div className="pl-5">
                  <strong className="block font-display text-3xl font-semibold">
                    ∞
                  </strong>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                    Lives to inspire
                  </span>
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[720px]">
              <div
                className="hero-books relative aspect-[1.04/1] w-full"
                aria-label="The four books by Rev. Fatoki Sunday O."
              >
                {books.map((book) => (
                  <button
                    type="button"
                    key={book.id}
                    onClick={() => setSelectedBook(book)}
                    className={`hero-book hero-book-${book.id} absolute focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold`}
                    aria-label={`View details for ${book.title}`}
                  >
                    <img
                      src={book.front}
                      alt={`Cover of ${book.title}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
                <div className="absolute bottom-[2%] left-[10%] right-[7%] h-10 rounded-[50%] bg-ink/25 blur-xl" />
              </div>
              <button
                type="button"
                onClick={() => setSelectedBook(books[0])}
                className="absolute bottom-[4%] right-[1%] z-30 hidden size-28 place-items-center rounded-full border border-white/40 bg-gold text-center text-[10px] font-extrabold uppercase tracking-[0.15em] text-ink shadow-xl transition hover:rotate-6 lg:grid"
              >
                <span>
                  View
                  <br />
                  the covers
                </span>
              </button>
            </div>
          </div>
        </section>

        <section className="bg-ink py-6 text-white" aria-label="Core themes">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 text-[10px] font-bold uppercase tracking-[0.24em] text-white/70 sm:justify-between sm:px-8 lg:px-14">
            {[
              "Faith for the journey",
              "Hope for the heart",
              "Wisdom for today",
              "Purpose for tomorrow",
            ].map((item, index) => (
              <div key={item} className="flex items-center gap-4">
                {index > 0 && (
                  <span className="hidden size-1.5 rounded-full bg-gold sm:block" />
                )}
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="books" className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="grid gap-8 border-b border-ink/10 pb-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-gold">
                  The collection
                </p>
                <h2 className="font-display text-5xl font-semibold leading-[0.92] tracking-[-0.035em] sm:text-7xl">
                  Books for the
                  <br />
                  inner journey.
                </h2>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-slate-600 lg:justify-self-end">
                Each title meets a different moment of life—from needing mercy
                and courage to choosing the kind of future you want to build.
                Select any book to read its summary and view both original
                covers.
              </p>
            </div>

            <div className="mt-12 grid gap-6 xl:grid-cols-2">
              {books.map((book) => (
                <article
                  key={book.id}
                  className="book-card group overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white shadow-[0_18px_60px_rgba(11,28,44,0.06)]"
                >
                  <div className="grid h-full sm:grid-cols-[0.42fr_0.58fr]">
                    <button
                      type="button"
                      onClick={() => setSelectedBook(book)}
                      className={`relative min-h-[380px] overflow-hidden bg-gradient-to-br ${book.visual} p-9 sm:min-h-[470px]`}
                      aria-label={`View ${book.title} cover and details`}
                    >
                      <span className="absolute left-5 top-5 font-display text-5xl font-semibold text-white/15">
                        {String(book.id).padStart(2, "0")}
                      </span>
                      <span className="absolute -right-14 -top-10 size-52 rounded-full border border-white/10" />
                      <img
                        src={book.front}
                        alt={`Front cover of ${book.title}`}
                        loading="lazy"
                        className="book-cover-shadow relative mx-auto h-[305px] w-auto max-w-full object-contain transition duration-500 group-hover:-translate-y-2 group-hover:rotate-[-1deg] sm:h-[350px]"
                      />
                      <span className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.2em] text-white/60">
                        Tap to view cover
                      </span>
                    </button>

                    <div className="flex flex-col p-7 sm:p-9">
                      <p className="text-[10px] font-bold uppercase tracking-[0.19em] text-gold">
                        {book.eyebrow}
                      </p>
                      <h3 className="mt-4 max-w-sm font-display text-4xl font-semibold leading-[0.92] tracking-[-0.025em] text-ink">
                        {book.title}
                      </h3>
                      <p className="mt-5 leading-7 text-slate-600">
                        {book.description}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {book.themes.map((theme) => (
                          <span
                            key={theme}
                            className="rounded-full bg-paper px-3 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-ink/65"
                          >
                            {theme}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedBook(book)}
                        className="mt-auto flex items-center justify-between border-t border-ink/10 pt-6 text-sm font-bold text-ink transition hover:text-emerald"
                      >
                        Read more & view back cover
                        <span className="grid size-10 place-items-center rounded-full bg-ink text-white transition group-hover:bg-gold group-hover:text-ink">
                          <ArrowRight size={17} />
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-parchment py-24 sm:py-32">
          <div className="mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:px-14">
            <div className="relative mx-auto w-full max-w-[600px] pb-14 pr-0 sm:pr-14">
              <div className="absolute -left-6 -top-6 hidden size-36 rounded-full border border-gold/30 sm:block" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-[2rem] bg-ink shadow-[0_30px_90px_rgba(11,28,44,0.18)]">
                <img
                  src="/images/auth2.jpeg"
                  alt="Rev. Fatoki Sunday O."
                  loading="lazy"
                  className="h-full w-full object-cover object-[center_26%]"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" />
                <p className="absolute bottom-8 left-8 right-8 font-display text-2xl font-medium italic leading-7 text-white sm:text-3xl sm:leading-9">
                  “Be inspired.
                  <br />
                  Live transformed.”
                </p>
              </div>
              <div className="absolute bottom-0 right-0 w-[45%] overflow-hidden rounded-[1.5rem] border-[6px] border-parchment bg-ink shadow-xl sm:w-[42%]">
                <img
                  src="/images/authorwithbooks2.jpeg"
                  alt="Rev. Fatoki holding his four books"
                  loading="lazy"
                  className="aspect-[4/5] h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="max-w-2xl lg:pl-8">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-gold">
                About the author
              </p>
              <h2 className="font-display text-5xl font-semibold leading-[0.92] tracking-[-0.035em] sm:text-7xl">
                Rev. Fatoki
                <br />
                <span className="font-normal italic text-emerald">
                  Sunday O.
                </span>
              </h2>
              <p className="mt-8 text-xl font-medium leading-8 text-ink">
                A minister, educator, counsellor and author committed to helping
                people find hope, direction and practical wisdom.
              </p>
              <p className="mt-6 leading-8 text-slate-600">
                Rev. Fatoki answered the call to preach good news, bring hope
                and encourage people through faith. He holds an M.Ed. in
                Guidance and Counselling from the University of Lagos and has
                years of experience in education, administration and
                counselling. His books carry that same pastoral heart: honest
                about life’s challenges, rooted in Scripture and focused on
                transformation.
              </p>

              <div className="mt-9 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-ink/10 bg-paper/70 p-5">
                  <GraduationCap className="mb-4 text-gold" size={24} />
                  <h3 className="font-display text-xl font-semibold">
                    Teacher & counsellor
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Practical guidance shaped by experience in education and
                    counselling.
                  </p>
                </div>
                <div className="rounded-2xl border border-ink/10 bg-paper/70 p-5">
                  <BookOpen className="mb-4 text-gold" size={24} />
                  <h3 className="font-display text-xl font-semibold">
                    Faith-centred author
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Four books written to encourage faith, purpose and resilient
                    living.
                  </p>
                </div>
              </div>

              <a
                href="#contact"
                className="mt-9 inline-flex items-center gap-3 text-sm font-bold text-ink underline decoration-gold decoration-2 underline-offset-8 transition hover:text-emerald"
              >
                Invite, support or connect with Rev. Fatoki
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section id="reviews" className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-gold">
                Reader recommendations
              </p>
              <h2 className="font-display text-5xl font-semibold leading-[0.95] tracking-[-0.035em] sm:text-7xl">
                Words that point
                <br />
                <span className="font-normal italic text-emerald">
                  back to God.
                </span>
              </h2>
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {books
                .filter((book) => book.endorsement)
                .map((book, index) => (
                  <figure
                    key={book.id}
                    className={`relative flex min-h-[330px] flex-col rounded-[1.75rem] border p-8 sm:p-10 ${index === 1 ? "border-ink bg-ink text-white" : "border-ink/10 bg-paper text-ink"}`}
                  >
                    <Quote size={34} strokeWidth={1.4} className="text-gold" />
                    <blockquote className="mt-8 font-display text-2xl font-medium italic leading-8">
                      “{book.endorsement?.quote}”
                    </blockquote>
                    <figcaption className="mt-auto pt-9">
                      <p
                        className={`text-xs font-extrabold uppercase tracking-[0.13em] ${index === 1 ? "text-white" : "text-ink"}`}
                      >
                        {book.endorsement?.person}
                      </p>
                      <p
                        className={`mt-2 text-xs ${index === 1 ? "text-white/50" : "text-slate-500"}`}
                      >
                        On {book.title}
                      </p>
                    </figcaption>
                  </figure>
                ))}
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-emerald py-24 text-white sm:py-28">
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-14">
            <div className="relative mx-auto w-full max-w-[540px]">
              <div className="absolute -inset-8 rounded-full border border-white/10" />
              <img
                src="/images/hisbooks.jpeg"
                alt="The complete four-book collection by Rev. Fatoki Sunday O."
                loading="lazy"
                className="relative w-full rounded-[1.5rem] shadow-[0_28px_70px_rgba(0,0,0,0.28)]"
              />
            </div>
            <div className="lg:pl-10">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold-light">
                The complete collection
              </p>
              <h2 className="mt-5 font-display text-5xl font-semibold leading-[0.92] tracking-[-0.035em] sm:text-7xl">
                Four books.
                <br />
                <span className="font-normal italic text-gold-light">
                  One meaningful gift.
                </span>
              </h2>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">
                Choose the title that speaks to your present season, or ask
                about getting the complete collection for yourself, a friend, a
                church group or a counselling resource.
              </p>
              <div className="mt-8 space-y-3">
                {[
                  "Personal reading and reflection",
                  "Thoughtful gifts for friends and family",
                  "Church, mentoring and counselling conversations",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm font-semibold text-white/90"
                  >
                    <span className="grid size-6 place-items-center rounded-full bg-gold text-ink">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
              <a
                href={orderLink()}
                target="_blank"
                rel="noreferrer"
                className="mt-10 inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 text-sm font-extrabold text-ink transition hover:-translate-y-0.5 hover:bg-gold-light"
              >
                Ask about the collection
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="relative bg-paper py-24 sm:py-32">
          <div className="absolute inset-x-0 top-0 mx-auto h-px max-w-[1320px] bg-ink/10" />
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="grid gap-12 rounded-[2rem] bg-ink p-7 text-white sm:p-12 lg:grid-cols-[1.15fr_0.85fr] lg:p-16">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
                  Get in touch
                </p>
                <h2 className="mt-5 max-w-3xl font-display text-5xl font-semibold leading-[0.92] tracking-[-0.035em] sm:text-7xl">
                  Ready for a book that meets you{" "}
                  <span className="font-normal italic text-gold-light">
                    where you are?
                  </span>
                </h2>
                <p className="mt-7 max-w-xl text-lg leading-8 text-white/60">
                  Reach out to ask about availability, the complete collection,
                  speaking invitations or supporting Rev. Fatoki’s ministry.
                </p>
              </div>

              <div className="flex flex-col justify-center gap-4">
                <a
                  href={orderLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link group flex items-center gap-4 rounded-2xl border border-white/15 p-5 transition hover:border-gold hover:bg-white/5"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gold text-ink">
                    <MessageCircle size={20} />
                  </span>
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
                      Fastest response
                    </span>
                    <span className="mt-1 block font-display text-xl font-semibold">
                      Chat on WhatsApp
                    </span>
                  </span>
                  <ArrowRight
                    className="ml-auto transition group-hover:translate-x-1"
                    size={18}
                  />
                </a>
                <a
                  href={`tel:${phoneNumber}`}
                  className="contact-link group flex items-center gap-4 rounded-2xl border border-white/15 p-5 transition hover:border-gold hover:bg-white/5"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10 text-gold">
                    <Phone size={20} />
                  </span>
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
                      Call
                    </span>
                    <span className="mt-1 block font-display text-xl font-semibold">
                      {displayPhone}
                    </span>
                  </span>
                  <ArrowRight
                    className="ml-auto transition group-hover:translate-x-1"
                    size={18}
                  />
                </a>
                <a
                  href={`mailto:${emailAddress}?subject=${encodeURIComponent("Enquiry about Rev. Fatoki’s books")}`}
                  className="contact-link group flex items-center gap-4 rounded-2xl border border-white/15 p-5 transition hover:border-gold hover:bg-white/5"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10 text-gold">
                    <Mail size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
                      Email
                    </span>
                    <span className="mt-1 block truncate font-display text-xl font-semibold">
                      {emailAddress}
                    </span>
                  </span>
                  <ArrowRight
                    className="ml-auto shrink-0 transition group-hover:translate-x-1"
                    size={18}
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink/10 bg-paper">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-10 sm:px-8 md:grid-cols-3 md:items-center lg:px-14">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-ink text-gold">
              <BookOpen size={17} />
            </span>
            <span className="font-display text-lg font-semibold">
              Rev. Fatoki Sunday O.
            </span>
          </a>
          <p className="text-sm text-slate-500 md:text-center">
            Books that inspire faith and transform lives.
          </p>
          <div className="flex gap-5 text-xs font-bold uppercase tracking-[0.12em] text-ink/60 md:justify-end">
            <a href="#books" className="hover:text-emerald">
              Books
            </a>
            <a href="#about" className="hover:text-emerald">
              About
            </a>
            <a href="#contact" className="hover:text-emerald">
              Contact
            </a>
          </div>
        </div>
        <div className="border-t border-ink/10 px-5 py-5 text-center text-[11px] text-slate-400">
          © {new Date().getFullYear()} Rev. Fatoki Sunday O. All rights
          reserved.
        </div>
      </footer>

      {selectedBook && (
        <BookModal
          key={selectedBook.id}
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
        />
      )}
    </div>
  );
}

export default App;
