import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Nomograma from "./pages/Nomograma";
import Fenotipos from "./pages/Fenotipos";
import Sobre from "./pages/Sobre";
import Simulacao from "./pages/Simulacao";
import Comparacao from "./pages/Comparacao";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/nomograma"} component={Nomograma} />
      <Route path={"/fenotipos"} component={Fenotipos} />
      <Route path={"/sobre"} component={Sobre} />
      <Route path={"/simulacao"} component={Simulacao} />
      <Route path={"/comparacao"} component={Comparacao} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
