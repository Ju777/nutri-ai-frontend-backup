import React, { useEffect, useState } from "react";
import PaymentForm from "./components/PaymentForm";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useAtomValue } from "jotai";
import { userDataAtom } from "../../atoms/SessionAtom";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

// Note that the REACT_APP_STRIPE_PUBLIC_KEY is different between LOCAL/DEV environments and PROD environment.
const stripeTestPromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLIC_KEY);

const Payement = () => {
  const userData = useAtomValue(userDataAtom);
  const [clientSecret, setClientSecret] = useState("");
  // const paymentFormAccess = useAtomValue(paymentFormAccessAtom);
  const redirect = useNavigate();
  // const campaignPrice = useAtomValue(campaignPriceAtom);

  const appearance = {
    theme: "flat",
    labels: "floating",

    variables: {
      colorPrimary: "#51DFAD",
      colorBackground: "#F1F1F1",
      colorText: "#30313d",
      colorDanger: "#df1b41",
      fontFamily: "Ideal Sans, system-ui, sans-serif",
      spacingUnit: "3px",
      borderRadius: "4px",
      fontSizeSm: "0.2rem",
      fontLineHeight: "10px",
    },

    rules: {
      ".Tab": {
        border: "1px solid #E0E6EB",
        display: "none",
        visibility: "hidden",
        boxShadow:
          "0px 1px 1px rgba(0, 0, 0, 0.03), 0px 3px 6px rgba(18, 42, 66, 0.02)",
      },
    },
  };

  const options = {
    clientSecret,
    appearance,
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    // Creation of the payment intent through the backend 

    // console.log("CHECK 1");
    if (userData) {
      // console.log("CHECK 2");
      fetch(process.env.REACT_APP_BACKEND_URL + "/charges", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: Cookies.get("TokenSession"),
        },
        body: JSON.stringify({
          amount: 150 * 100,
          currency: "eur",
          requester: userData,
        }),
      })
        .then((response) => {
          // console.log("CHECK 3", response);
          return response.json();
        })
        .then((data) => {
          // console.log("CHECK 4", data);
          setClientSecret(data.clientSecret);
        })
        .catch((error) =>
          console.error("ERREUR DE CHARGES =>\n", error.message)
        );
    }
    // } else {
    //   // console.log("CHECK 5");
    //   redirect("/login");
    // }
  }, [userData, redirect]);

  return (
    <>
      <div>
        <div id="payement-disclaimer">
          <span className="font-size-075">
            <span className="blinking-red-text">Ne changez pas de page</span>{" "}
            pour ne pas perdre votre progression
          </span>
        </div>

        <div id="payement-form-container">
          {/* <span>clientSecret : {clientSecret}</span> */}
          {clientSecret ? (
            <>
              <Elements options={options} stripe={stripeTestPromise}>
                <PaymentForm />
              </Elements>
            </>
          ) : (
            <>Loading</>
          )}
        </div>
      </div>
    </>
  );
};

export default Payement;
