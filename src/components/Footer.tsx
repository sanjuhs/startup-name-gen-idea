import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-gray-100 py-8 mt-16">
      <div className="container mx-auto text-center">
        <p className="text-lg mb-4">
          Made with ❤️ to test LLMs 🤖 and inspire startups 🚀
        </p>
        <p className="mb-2">
          <Link
            href="https://www.linkedin.com/in/sanjayprasad-h-s-921a54ba/"
            className="text-blue-600 hover:underline"
          >
            Connect on LinkedIn
          </Link>
        </p>
        <p>
          <Link
            href="https://sanjayprasadhs.com"
            className="text-blue-600 hover:underline"
          >
            Visit my website
          </Link>
        </p>
      </div>
    </footer>
  );
}
