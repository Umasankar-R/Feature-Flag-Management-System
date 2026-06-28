import {
	BrowserRouter,
	Routes,
	Route
} from "react-router-dom";

import Login from "../pages/Login";

import Signup from "../pages/Signup";

import Organizations from "../pages/Organizations";

import FeatureFlags from "../pages/FeatureFlags";

import ProtectedRoute from "../components/ProtectedRoute";

import DashboardLayout from "../layouts/DashboardLayout";

const AppRoutes = () => {

	return (

		<BrowserRouter>

			<Routes>

				<Route
					path="/"
					element={<Login />}
				/>

				<Route
					path="/signup"
					element={<Signup />}
				/>

				<Route

					path="/organizations"

					element={

						<ProtectedRoute>

							<DashboardLayout>

								<Organizations />

							</DashboardLayout>

						</ProtectedRoute>

					}

				/>

				<Route

					path="/feature-flags"

					element={

						<ProtectedRoute>

							<DashboardLayout>

								<FeatureFlags />

							</DashboardLayout>

						</ProtectedRoute>

					}

				/>

			</Routes>

		</BrowserRouter>

	);

};

export default AppRoutes;