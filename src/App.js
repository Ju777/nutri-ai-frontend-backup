import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage/Homepage";
import SharedLayout from "./shared/SharedLayout/SharedLayout";
import SignUpForm from "./pages/SignUp/SignUpForm";
import ConfirmRegistration from "./pages/SignUp/ConfirmRegistration/ConfirmRegistration";
import SignInForm from "./pages/SignIn/SignInForm";
import SendResetPasswordInstructions from "./pages/SignIn/ResetUserPassword/SendResetPasswordInstructions";
import ResetPasswordForm from "./pages/SignIn/ResetUserPassword/ResetPasswordForm";
import ResendConfirmationEmail from "./pages/SignUp/ConfirmRegistration/ResendConfirmationEmail";
import Management from "./pages/Management/Management";
import Contact from "./pages/Contact/Contact";
import Dashboard from "./pages/Dashboard/Dashboard";
import UserInformationsEdition from "./pages/Dashboard/UserInformationsEdition";
import NeedAuthentication from "./shared/ProtectedRoutes/NeedAuthentication";
import NeedAnAdminRole from "./shared/ProtectedRoutes/NeedAnAdminRole";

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
          <Route path="/contact" element={<Contact />} />

          <Route element={<NeedAuthentication />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route
              path="/user-informations-edition"
              element={<UserInformationsEdition />}
            />

            <Route element={<NeedAnAdminRole />}>
              <Route path="/management" element={<Management />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
