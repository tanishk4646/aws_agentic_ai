
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card";

// export default function HomePage() {
//   return (
//     <div className="max-w-4xl mx-auto text-center">
//       <h1 className="text-4xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">
//         Welcome to AWS-Agentic Automation 🚀
//       </h1>
//       <p className="text-lg mb-6 text-gray-600 dark:text-gray-300">
//         Automate your AWS infrastructure with the power of Agentic AI.
//       </p>

//       {/* <Button label="Get Started" onClick={() => alert("🚀 Let's go!")} /> */}

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
//         <Card className="shadow-md">
//           <CardContent className="p-6">
//             <h2 className="font-semibold text-xl mb-2">Authentication</h2>
//             <p>Secure login and user management with ease.</p>
//           </CardContent>
//         </Card>
//         <Card className="shadow-md">
//           <CardContent className="p-6">
//             <h2 className="font-semibold text-xl mb-2">Dashboard</h2>
//             <p>Track your automation workflows in real-time.</p>
//           </CardContent>
//         </Card>
//         <Card className="shadow-md">
//           <CardContent className="p-6">
//             <h2 className="font-semibold text-xl mb-2">AWS Automation</h2>
//             <p>Deploy and manage AWS resources with one click.</p>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }
// "use client";

// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";

// export default function HomePage() {
//   return (
//     <div className="max-w-4xl mx-auto text-center">
//       <h1 className="text-4xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">
//         Welcome to AWS-Agentic Automation 🚀
//       </h1>
//       <p className="text-lg mb-6 text-gray-600 dark:text-gray-300">
//         Automate your AWS infrastructure with the power of Agentic AI.
//       </p>

//       <Button onClick={() => alert("🚀 Let's go!")}>
//         Get Started
//       </Button>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
//         <Card className="shadow-md">
//           <CardContent className="p-6">
//             <h2 className="font-semibold text-xl mb-2">Authentication</h2>
//             <p>Secure login and user management with ease.</p>
//           </CardContent>
//         </Card>
//         <Card className="shadow-md">
//           <CardContent className="p-6">
//             <h2 className="font-semibold text-xl mb-2">Dashboard</h2>
//             <p>Track your automation workflows in real-time.</p>
//           </CardContent>
//         </Card>
//         <Card className="shadow-md">
//           <CardContent className="p-6">
//             <h2 className="font-semibold text-xl mb-2">AWS Automation</h2>
//             <p>Deploy and manage AWS resources with one click.</p>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }
"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black text-center text-white px-4">
      {/* Background dots effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(29,78,216,0.15)_1px,transparent_1px)] [background-size:20px_20px]" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Build, manage and <br /> train your{" "}
          <span className="text-blue-500">AI Workforce.</span>
        </h1>
        <p className="text-lg text-gray-300 mb-8">
          Automate your workflows – the simplest way to migrate from human to AI.
        </p>

        {/* Input Box */}
        <div className="flex items-center bg-black/60 backdrop-blur-md rounded-2xl border border-gray-700 overflow-hidden mb-8">
          <Input
            type="text"
            placeholder="Describe the agent you want to build or the task you want completed..."
            className="flex-1 bg-transparent border-0 text-white placeholder-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          <Button className="rounded-none rounded-r-2xl px-6">Go</Button>
        </div>

        {/* Suggestion Pills */}
        <div className="flex flex-wrap justify-center gap-3">
          <span className="px-4 py-2 bg-gray-800 rounded-full text-sm hover:bg-gray-700 cursor-pointer">
            🍞 Find best bakeries map
          </span>
          <span className="px-4 py-2 bg-gray-800 rounded-full text-sm hover:bg-gray-700 cursor-pointer">
            👥 Source talent & candidates
          </span>
          <span className="px-4 py-2 bg-gray-800 rounded-full text-sm hover:bg-gray-700 cursor-pointer">
            📈 Develop market strategy
          </span>
          <span className="px-4 py-2 bg-gray-800 rounded-full text-sm hover:bg-gray-700 cursor-pointer">
            🛠 Automate support tickets
          </span>
        </div>
      </div>
    </section>
  );
}
