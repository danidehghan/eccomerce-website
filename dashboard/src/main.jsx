import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import App from "./App.jsx";
import store from "./store/index.js";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={store}>
      <App />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: "#FFFFFF",
            color: "#171717",
            border: "1px solid #DCFCE7",
            borderRadius: "14px",
            padding: "14px 18px",
            boxShadow: "0 8px 30px rgba(0, 200, 83, 0.12)",
            fontFamily: "inherit",
          },
          success: {
            iconTheme: {
              primary: "#00C853",
              secondary: "#FFFFFF",
            },
          },
          error: {
            iconTheme: {
              primary: "#EF4444",
              secondary: "#FFFFFF",
            },
          },
        }}
      />
    </Provider>
  </BrowserRouter>,
);
