export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 mt-10 py-6">
      <div className="max-w-7xl mx-auto text-center text-sm">
        <p>© {new Date().getFullYear()} AWS-Agentic Automation. All rights reserved.</p>
      </div>
    </footer>
  );
}
