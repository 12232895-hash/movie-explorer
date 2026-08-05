const About = () => {
  return (
    <div className="container mx-auto px-6 py-16 max-w-3xl">
      <h1 className="text-3xl font-black tracking-tight text-white mb-6">
        About <span className="text-red-600">MovieExplorer</span>
      </h1>
      <p className="text-zinc-400 leading-relaxed mb-8 text-sm">
        MovieExplorer is a modern, responsive single-page cinema web application built to explore movies, ratings, and plot overviews effortlessly.
      </p>

      <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
        <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
          Tech Stack
        </h2>
        <ul className="text-zinc-400 space-y-2 text-xs">
          <li>• React.js (Component Architecture)</li>
          <li>• React Router DOM (Navigation)</li>
          <li>• Tailwind CSS (Responsive Design)</li>
        </ul>
      </div>
    </div>
  );
};

export default About;