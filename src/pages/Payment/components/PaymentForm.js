import React, { useEffect, useState } from "react";
import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";

const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const [message, setMessage] = useState(null);
  const [isPaymentLoading, setIsPaymentLoading] = useState(false);
  const [displayCGVPopUp, setDisplayCGVPopUP] = useState(false);

  useEffect(() => {
    if (!stripe) {
      return;
    }
    const clientSecret = new URLSearchParams(window.location.search).get(
      "payment_intent_client_secret"
    );
    if (!clientSecret) {
      return;
    }
    stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
      switch (paymentIntent.status) {
        case "succeeded":
          setMessage("Payment succeeded!");
          break;
        case "processing":
          setMessage("Your payment is processing.");
          break;
        case "requires_payment_method":
          setMessage("Your payment was not successful, please try again.");
          break;
        default:
          setMessage("Something went wrong.");
          break;
      }
    });
  }, [stripe]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) {
      return;
    }

    setIsPaymentLoading(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url:
          process.env.REACT_APP_FRONTEND_URL + "/payment/payment-successfull",
      },
    });
    if (error.type === "card_error" || error.type === "validation_error") {
      setMessage(error.message);
    } else {
      setMessage("An unexpected error occured.");
    }
    setIsPaymentLoading(false);
  };

  return (
    <>
      <div className="form-container">
        <form onSubmit={handleSubmit} id="payement-form">
          <h2 className="margin-bottom-2vh">
            Montant : <span className="font-green">149 € TTC</span>
          </h2>
          <PaymentElement id="payment-element" />
          {isPaymentLoading ? (
            <>
              <div>Loading ...</div>
            </>
          ) : (
            <>
              <div>
                <input required type="checkbox"/>
                Cochez la case pour valider les{" "}
                <span className="font-weight-bold cursor-pointer" onClick={() => setDisplayCGVPopUP(true)}>
                  conditions de vente
                </span>
              </div>

              <div>
                <button type="submit">Cliquez pour payer</button>
              </div>
            </>
          )}

          {message && <div id="payment-message">{message}</div>}
        </form>
      </div>

      {displayCGVPopUp && (
        <PopUpInfo
          popUpTitle="Conditions générales de vente"
          popUpText="Dernière mise à jour le 01/01/2024"
          setDisplayPopUp={setDisplayCGVPopUP}
        />
      )}
    </>
  );
};

export default PaymentForm;
