import { useState } from "react";
import { PerformanceProvider } from "@/context/PerformanceContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { ChatPanel } from "@/components/chat/ChatPanel";

import { Hero } from "@/sections/Hero";
import { StatsStrip } from "@/sections/StatsStrip";
import { Skills } from "@/sections/Skills";
import { Experience } from "@/sections/Experience";
import { Projects } from "@/sections/Projects";
import { Certifications } from "@/sections/Certifications";
import { Education } from "@/sections/Education";
import { Contact } from "@/sections/Contact";

function App() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <PerformanceProvider>
      <div className="min-h-screen bg-bg text-text-primary font-body">
        <Navbar />

        <main>
          <Hero onChatOpen={() => setChatOpen(true)} />
          <StatsStrip />
          <Skills />
          <Experience />
          <Projects />
          <Certifications />
          <Education />
          <Contact />
        </main>

        <Footer />

        {/* Chat */}
        <ChatWidget onClick={() => setChatOpen(true)} isOpen={chatOpen} />
        <ChatPanel isOpen={chatOpen} onClose={() => setChatOpen(false)} />
      </div>
    </PerformanceProvider>
  );
}

export default App;
