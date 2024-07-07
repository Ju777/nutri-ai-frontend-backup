import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage/Homepage";
import SharedLayout from "./shared/SharedLayout/SharedLayout";
import SignUpForm from "./pages/SignUp/SignUpForm";
import ConfirmRegistration from "./pages/SignUp/ConfirmRegistration/ConfirmRegistration";
import SignInForm from "./pages/SignIn/SignInForm";
import UserAccount from "./pages/UserAccount/UserAccount";
import ProtectedRoutes from "./shared/ProtectedRoutes/ProtectedRoutes";
import SendResetPasswordInstructions from "./pages/SignIn/ResetUserPassword/SendResetPasswordInstructions";
import ResetPasswordForm from "./pages/SignIn/ResetUserPassword/ResetPasswordForm";
import ResendConfirmationEmail from "./pages/SignUp/ConfirmRegistration/ResendConfirmationEmail";
import UserAccountEdition from "./pages/UserAccount/UserAccountEdition";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SharedLayout />}>
          <Route index path="/" element={<Homepage />} />
          <Route path="/sign-up" element={<SignUpForm />} />
          <Route
            path="/sign-up/confirmation/:token"
            element={<ConfirmRegistration />}
          />
          <Route
            path="/sign-up/resend-confirmation-email"
            element={<ResendConfirmationEmail />}
          />
          <Route path="/login" element={<SignInForm />} />
          <Route
            path="/reset-user-password"
            element={<SendResetPasswordInstructions />}
          />
          <Route path="/new_password/:token" element={<ResetPasswordForm />} />

          <Route element={<ProtectedRoutes />}>
            <Route path="/user-account" element={<UserAccount />} />
            <Route
              path="/user-account-edition"
              element={<UserAccountEdition />}
            />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
