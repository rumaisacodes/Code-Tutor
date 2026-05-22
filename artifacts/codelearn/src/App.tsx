import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Shell } from "./components/layout/Shell";
import { Home } from "./pages/Home";
import { Languages } from "./pages/Languages";
import { LanguageDetail } from "./pages/LanguageDetail";
import { Assessment } from "./pages/Assessment";
import { Curriculum } from "./pages/Curriculum";
import { Lesson } from "./pages/Lesson";
import { Memes } from "./pages/Memes";
import { Journal } from "./pages/Journal";
import { JournalEntryPage } from "./pages/JournalEntry";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
    },
  },
});

function Router() {
  return (
    <Shell>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/languages" component={Languages} />
        <Route path="/languages/:languageId" component={LanguageDetail} />
        <Route path="/languages/:languageId/assess" component={Assessment} />
        <Route path="/languages/:languageId/learn" component={Curriculum} />
        <Route path="/lessons/:lessonId" component={Lesson} />
        <Route path="/memes" component={Memes} />
        <Route path="/journal" component={Journal} />
        <Route path="/journal/:entryId" component={JournalEntryPage} />
        <Route component={NotFound} />
      </Switch>
    </Shell>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
