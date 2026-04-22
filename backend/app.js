import express from "express";
import packagesRoutes from "./src/routes/packagesRoutes.js";
import vehiclesRoutes from "./src/routes/vehiclesRoutes.js";
import driversRoutes from "./src/routes/driversRoutes.js";
import routesRoutes from "./src/routes/routesRoutes.js";
import shipmentsRoutes from "./src/routes/shipmentsRoutes.js";
import customerRoutes from "./src/routes/customerRoutes.js";
import registerCustomerRoutes from "./src/routes/registerCustomerRoutes.js";
import registerDriverRoutes from "./src/routes/registerDriverRoutes.js";
import cookieParser from "cookie-parser";
import loginCustomerRoutes from "./src/routes/login.js";
import loginDriverRoutes from "./src/routes/loginDriver.js";
import logoutRoutes from "./src/routes/logoutRoutes.js";
import cors from "cors";

const app = express();

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
}));

app.use(cookieParser());

app.use(express.json());

app.use("/api/Packages", packagesRoutes);
app.use("/api/Vehicles", vehiclesRoutes);
app.use("/api/Drivers", driversRoutes);
app.use("/api/Routes", routesRoutes);
app.use("/api/Shipments", shipmentsRoutes);
app.use("/api/Customers", customerRoutes);
app.use("/api/registerCustomer", registerCustomerRoutes);
app.use("/api/registerDriver", registerDriverRoutes);
app.use("/api/login", loginCustomerRoutes);
app.use("/api/loginDriver", loginDriverRoutes);
app.use("/api/logout", logoutRoutes);

export default app;