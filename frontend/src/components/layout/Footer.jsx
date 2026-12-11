
import {
  Zap,
  Code2,
  ArrowUp,
  Code,
} from "lucide-react";

const productLinks = [
  { title: "Features", href: "#features" },
  { title: "How It Works", href: "#how-it-works" },
  { title: "About", href: "#about" },
  { title: "Get Started", href: "#get-started" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">

      <div className="max-w-7xl mx-auto px-5 py-14">

        <div
          className="grid grid-cols-1
          md:grid-cols-2 lg:grid-cols-4 gap-10"
        >

          {/* Brand */}
          <div className="lg:col-span-2">

            <a
              href="#home"
              className="inline-flex
              items-center gap-3"
            >
              <div
                className="p-2 rounded-lg
                bg-primary text-background"
              >
                <Zap size={23} fill="currentColor" />
              </div>

              <span
                className="text-2xl
                font-heading font-bold"
              >
                SnapQuiz
              </span>
            </a>

            <p
              className="mt-5 max-w-sm
              text-sm text-muted leading-relaxed"
            >
              An AI-powered learning platform designed
              to transform study notes into interactive
              quizzes and personalized learning experiences.
            </p>

          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold">
              Product
            </h3>

            <div className="mt-5 space-y-3">
              {productLinks.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  className="block text-sm text-muted
                  hover:text-primary transition-colors"
                >
                  {link.title}
                </a>
              ))}
            </div>
          </div>

          {/* Project Links */}
          <div>
            <h3 className="font-semibold">
              Project
            </h3>

            <div className="mt-5 space-y-4">

              <a
                href="https://github.com/rupesh240309/SnapQuiz"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2
                text-sm text-muted
                hover:text-primary transition-colors"
              >
                <Code2 size={18} />
                GitHub Repository
              </a>

              <a
                href="#home"
                className="flex items-center gap-2
                text-sm text-muted
                hover:text-primary transition-colors"
              >
                <ArrowUp size={18} />
                Back to Top
              </a>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div
          className="mt-12 pt-6 border-t
          border-border flex flex-col
          md:flex-row justify-between gap-3"
        >
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} SnapQuiz.
            All rights reserved.
          </p>

          <p className="text-xs text-muted">
            Designed & Developed by

            <span className="text-primary">
              {" "}Rupesh Dhurwey
            </span>
          </p>
        </div>

      </div>
    </footer>
  );
}
