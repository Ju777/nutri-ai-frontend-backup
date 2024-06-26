import React, { useState } from "react";
import { signIn } from "../../utils/functions/functionsForSessionManagement";
import { useSetAtom } from "jotai";
import { isUserConnectedAtom } from "../../atoms/SessionAtom";
import { cleanInput } from "../../utils/functions/functionsForFormsInputsManagement";
import PopUps from "../../shared/PopUps/PopUps";
import { IoIosCheckmarkCircle } from "react-icons/io";

const SignInForm = () => {
  const setIsUserConnected = useSetAtom(isUserConnectedAtom);

  const [signInErrorMessage, setSignInErrorMessage] = useState("");
  const [displaySignInErrorPopUp, setDisplaySignInErrorPopUp] = useState(false);

  const handleSignIn = (e) => {
    e.preventDefault();

    const email = cleanInput(e.target.email.value);
    const password = cleanInput(e.target.password.value);

    signIn(
      email,
      password,
      setIsUserConnected,
      // setDisplaySignUpForm,
      setSignInErrorMessage,
      setDisplaySignInErrorPopUp
    );
  };

  return (
    <>
      <div id="sign-up-in-form-container">
        <form onSubmit={(e) => handleSignIn(e)}>
          <div className="sign-up-in-form-title-container">
            <h1>CONNEXION</h1>
          </div>
          <div>
            <div>
              <label>email</label>
            </div>
            <div>
              <input
                type="email"
                name="email"
                className="text-input"
                required
              />
            </div>
          </div>
          <div>
            <div>
              <label>mot de passe</label>
            </div>
            <div>
              <input
                type="password"
                name="password"
                className="text-input"
                required
              />
            </div>
          </div>

          <div>
            <button type="submit">
              <IoIosCheckmarkCircle className="icon-ok-button-container" />
            </button>
          </div>
        </form>

        {/* <div>
          <IoIosCloseCircle
            // onClick={() => setDisplaySignUpForm(false)}
            className="icon-close-button-container"
          />
        </div> */}
      </div>

      {displaySignInErrorPopUp && (
        <PopUps
          popUpTitle="Erreur à l'inscription."
          popUpText={
            signInErrorMessage +
            " - Contactez l'assistance si le problème persiste."
          }
          setDisplayPopUp={setDisplaySignInErrorPopUp}
        />
      )}
    </>
  );
};

export default SignInForm;
