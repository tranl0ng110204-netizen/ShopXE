import { PayPalButtons } from "@paypal/react-paypal-js";

export default function PayPalButtonComponent() {
  return (
    <PayPalButtons
      createOrder={(data, actions) =>
        actions.order.create({
          purchase_units: [
            {
              amount: { value: "10.00" },
            },
          ],
        })
      }
      onApprove={(data, actions) =>
        actions.order.capture().then((details) => {
          console.log("Thanh toán thành công", details);
        })
      }
    />
  );
}
