import { createBrowserRouter, type RouteObject } from "react-router-dom";
import PrivateLayout from "@/core/layouts/PrivateLayout";
import AcknowledgementPage from "@/features/acknowledgement/pages/AcknowledgementPage";
import NotFound from "@/features/auth/pages/NotFound";
import Unauthorized from "@/features/auth/pages/Unauthorized";
import CriteriaPage from "@/features/criteria/pages/CriteriaPage";
import FormBuilderPage from "@/features/form-builder/pages/FormBuilderPage";
import PeerAssignmentsPage from "@/features/peer-assignments/pages/PeerAssignmentsPage";
import PeerRequestsPage from "@/features/peer-requests/pages/PeerRequestsPage";
import PerformanceLogPage from "@/features/performance-log/pages/PerformanceLogPage";
import PRCyclesPage from "@/features/pr-cycles/pages/PRCyclesPage";
import RoundTablePage from "@/features/round-table/pages/RoundTablePage";

import {
	employeeLoader,
	employeeOrLeadLoader,
	funcLeadLoader,
	hrAdminLoader,
} from "@/shared/loaders/auth.loader";
import RootRedirect from "./RootRedirect";

const routes: RouteObject[] = [
	{
		path: "/",
		element: <RootRedirect />,
	},
	{
		element: <PrivateLayout />,
		children: [
			{
				loader: hrAdminLoader,
				children: [
					{ path: "/admin/pr-cycles", element: <PRCyclesPage /> },
					{ path: "/criteria", element: <CriteriaPage /> },
					{ path: "/forms", element: <FormBuilderPage /> },
					{ path: "/round-table-admin", element: <RoundTablePage /> },
				],
			},
			{
				loader: funcLeadLoader,
				children: [
					{ path: "/performance-log", element: <PerformanceLogPage /> },
					{ path: "/peer-assignments", element: <PeerAssignmentsPage /> },
				],
			},
			{
				loader: employeeLoader,
				children: [{ path: "/peer-requests", element: <PeerRequestsPage /> }],
			},
			{
				loader: employeeOrLeadLoader,
				children: [
					{ path: "/pr-cycles", element: <PRCyclesPage /> },
					{ path: "/acknowledgement", element: <AcknowledgementPage /> },
					{ path: "/round-table", element: <RoundTablePage /> },
				],
			},
		],
	},
	{
		path: "/unauthorized",
		element: <Unauthorized />,
	},
	{
		path: "/*",
		element: <NotFound />,
	},
];

export const router = createBrowserRouter(routes);
