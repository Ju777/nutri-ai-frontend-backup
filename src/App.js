import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage/Homepage";
import SignUpForm from "./pages/SignUp/SignUpForm";
import ConfirmRegistration from "./pages/SignUp/ConfirmRegistration/ConfirmRegistration";
import SignInForm from "./pages/SignIn/SignInForm";
import SendResetPasswordInstructions from "./pages/SignIn/ResetUserPassword/SendResetPasswordInstructions";
import ResetPasswordForm from "./pages/SignIn/ResetUserPassword/ResetPasswordForm";
import ResendConfirmationEmail from "./pages/ManagementTeam/UsersManagement/components/ResendConfirmationEmail";
import Management from "./pages/ManagementTeam/Management";
import Contact from "./pages/Contact/Contact";
import NeedAuthentication from "./shared/ProtectedRoutes/NeedAuthentication";
import NeedAnAdminRole from "./shared/ProtectedRoutes/NeedAnAdminRole";
import GlobalSharedLayout from "./shared/SharedLayout/GlobalSharedLayout";
import ManagementSharedLayout from "./shared/SharedLayout/ManagementSharedLayout";
import UsersManagement from "./pages/ManagementTeam/UsersManagement/UsersManagement";
import TestsManagement from "./pages/ManagementTeam/TestsManagement/TestsManagement";
import UserDetailsEditForm from "./pages/Dashboard/components/UserDetailsEditForm";
import UserAvatarEditForm from "./pages/Dashboard/components/UserAvatarEditForm";
import UserDetails from "./pages/Dashboard/UserDetails";
import Payment from "./pages/Payment/Payment";
import PaymentSuccessfull from "./pages/Payment/components/PaymentSuccessfull";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GlobalSharedLayout />}>
          <Route index element={<Homepage />} />
          <Route path="sign-up" element={<SignUpForm />} />
          <Route
            path="sign-up/confirmation/:token"
            element={<ConfirmRegistration />}
          />

          <Route path="login" element={<SignInForm />} />
          <Route
            path="reset-user-password"
            element={<SendResetPasswordInstructions />}
          />
          <Route path="new_password/:token" element={<ResetPasswordForm />} />
          <Route path="contact" element={<Contact />} />

          <Route
            path="resend-confirmation-email"
            element={<ResendConfirmationEmail />}
          />

          <Route element={<NeedAuthentication />}>
            <Route path="user-details" element={<UserDetails />} />
            <Route
              path="user-details-edition"
              element={<UserDetailsEditForm />}
            />
            <Route
              path="user-details-edition/avatar"
              element={<UserAvatarEditForm />}
            />

            <Route path="payment" element={<Payment />} />
            <Route path="payment/payment-successfull" element={<PaymentSuccessfull />} />

            <Route element={<NeedAnAdminRole />}>
              <Route
                path="management-team"
                element={<ManagementSharedLayout />}
              >
                <Route index element={<Management />} />
                <Route path="users" element={<UsersManagement />} />
                <Route path="tests" element={<TestsManagement />} />
              </Route>
            </Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
