import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./core/api/queryClient";
import "./core/assets/styles/index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/AppRoute";

function App() {
	return (
		<QueryClientProvider client={queryClient}>
				<RouterProvider router={router} />
		</QueryClientProvider>
	);
}

export default App;
