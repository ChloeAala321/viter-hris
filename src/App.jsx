import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { routeDeveloper } from "./routes/routesDeveloper";
import { StoreProvider } from "./store/store/StoreContext";

function App() {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <StoreProvider>
        <Router>
          <Routes>
            <Route path="*" element={<>page not found.</>} />

            {routeDeveloper.map(({ ...routesProps }, key) => {
              return <Route key={key} item />;
            })}
          </Routes>
        </Router>
      </StoreProvider>
    </QueryClientProvider>
  );
}

export default App;
