// src/App.tsx
// Root application component
// Sets up routing and TanStack Query provider

import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import Header from '@components/Header';
import Footer from '@components/Footer';
import Home from '@components/Home';
import SinglePost from '@components/SinglePost';
import './index.css';


const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 30,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/post/:slug" element={<SinglePost />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
