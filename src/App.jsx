import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Desktop from './components/os/Desktop';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import ProjectDetail from './pages/ProjectDetail';
import BlogPost from './pages/BlogPost';
import AIPoweredMatching from './components/enhancements/AIPoweredMatching';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Desktop />} />
            <Route path="/home" element={<Home isInWindow={false} />} />
            <Route path="/about" element={<About isInWindow={false} />} />
            <Route path="/projects" element={<Projects isInWindow={false} />} />
            <Route path="/projects/:slug" element={<ProjectDetail isInWindow={false} />} />
            <Route path="/skills" element={<Skills isInWindow={false} />} />
            <Route path="/blog" element={<Blog isInWindow={false} />} />
            <Route path="/blog/:slug" element={<BlogPost isInWindow={false} />} />
            <Route path="/contact" element={<Contact isInWindow={false} />} />
            <Route path="/ai-matching" element={<AIPoweredMatching isInWindow={false} />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;