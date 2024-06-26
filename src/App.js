import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage/Homepage";
import SharedLayout from "./shared/SharedLayout/SharedLayout";
import SignUpForm from "./pages/SignUp/SignUpForm";
import SignInForm from "./pages/SignIn/SignInForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SharedLayout />}>
          <Route index path="/" element={<Homepage />} />
          <Route path="/sign-up" element={<SignUpForm />} />
          <Route path="/sign-in" element={<SignInForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
