import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import MainLayout from "@/layouts/MainLayout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Ministries from "@/pages/Ministries";
import Events from "@/pages/Events";
import EventDetail from "@/pages/EventDetail";
import Sermons from "@/pages/Sermons";
import Gallery from "@/pages/Gallery";
import Leadership from "@/pages/Leadership";
import Heritage from "@/pages/Heritage";
import Outreach from "@/pages/Outreach";
import Testimonies from "@/pages/Testimonies";
import Resources from "@/pages/Resources";
import Giving from "@/pages/Giving";
import Contact from "@/pages/Contact";
import Live from "@/pages/Live";
import NotFound from "@/pages/not-found";
import ScrollToTop from "@/components/ScrollToTop";

function Router() {
  return (
    <MainLayout>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/services" component={Services} />
        <Route path="/ministries" component={Ministries} />
        <Route path="/events" component={Events} />
        <Route path="/events/:id" component={EventDetail} />
        <Route path="/sermons" component={Sermons} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/leadership" component={Leadership} />
        <Route path="/heritage" component={Heritage} />
        <Route path="/outreach" component={Outreach} />
        <Route path="/testimonies" component={Testimonies} />
        <Route path="/resources" component={Resources} />
        <Route path="/giving" component={Giving} />
        <Route path="/contact" component={Contact} />
        <Route path="/live" component={Live} />
        <Route component={NotFound} />
      </Switch>
    </MainLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
