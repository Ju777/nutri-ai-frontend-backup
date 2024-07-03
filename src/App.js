import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage/Homepage";
import SharedLayout from "./shared/SharedLayout/SharedLayout";
import SignUpForm from "./pages/SignUp/SignUpForm";
import SignInForm from "./pages/SignIn/SignInForm";
import UserAccount from "./pages/UserAccount/UserAccount";
import ProtectedRoutes from "./shared/ProtectedRoutes/ProtectedRoutes";
import ResetUserPasswordForm from "./pages/SignIn/ResetUserPassword/ResetUserPasswordForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SharedLayout />}>
          <Route index path="/" element={<Homepage />} />
          <Route path="/sign-up" element={<SignUpForm />} />
          <Route path="/sign-in" element={<SignInForm />} />
          <Route
            path="/reset-user-password"
            element={<ResetUserPasswordForm />}
          />

          <Route element={<ProtectedRoutes />}>
            <Route path="/user-account" element={<UserAccount />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
