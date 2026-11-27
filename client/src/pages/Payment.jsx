
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  ArrowLeft,
  CreditCard,
  Smartphone,
  Building2,
  ShieldCheck,
  LockKeyhole,
} from "lucide-react";

import PageBackground from "../components/PageBackground";

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();

  const order = location.state?.order;

  const [paymentMethod, setPaymentMethod] = useState("upi");

  if (!order) {
    return (
      <PageBackground>
        <div className="text-center">
          <h2 className="text-xl font-semibold">
            No order found.
          </h2>

          <button
            onClick={() => navigate("/")}
            className="mt-5 rounded-xl bg-[#FF642F] px-5 py-3 font-semibold text-white"
          >
            Back to Home
          </button>
        </div>
      </PageBackground>
    );
  }

  const totalAmount = Number(
    order.pricing?.grandTotal || 0
  );

  const paymentMethods = [
    {
      id: "upi",
      name: "UPI",
      description: "Google Pay, PhonePe, Paytm",
      icon: Smartphone,
    },
    {
      id: "card",
      name: "Credit / Debit Card",
      description: "Visa, Mastercard and RuPay",
      icon: CreditCard,
    },
    {
      id: "netbanking",
      name: "Net Banking",
      description: "Pay using your bank account",
      icon: Building2,
    },
  ];

  return (
    <PageBackground>
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-bold tracking-[0.3em] text-[#FF642F]">
            SECURE CHECKOUT
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            Complete Your Payment
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Choose your preferred payment method to continue.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-[1.4fr_0.9fr]">

          {/* Payment Methods */}
          <div className="rounded-2xl border border-white/10 bg-[#1B211D] p-6">

            <h2 className="mb-6 text-xl font-semibold">
              Select Payment Method
            </h2>

            <div className="space-y-4">

              {paymentMethods.map((method) => {
                const Icon = method.icon;
                const selected = paymentMethod === method.id;

                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                      selected
                        ? "border-[#FF642F] bg-[#FF642F]/10"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <div className="rounded-lg bg-white/5 p-3">
                      <Icon
                        size={23}
                        className={
                          selected
                            ? "text-[#FF642F]"
                            : "text-gray-400"
                        }
                      />
                    </div>

                    <div className="flex-1">
                      <p className="font-semibold">
                        {method.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {method.description}
                      </p>
                    </div>

                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                        selected
                          ? "border-[#FF642F]"
                          : "border-gray-500"
                      }`}
                    >
                      {selected && (
                        <div className="h-2.5 w-2.5 rounded-full bg-[#FF642F]" />
                      )}
                    </div>
                  </button>
                );
              })}

            </div>

            <div className="mt-7 flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 p-4">
              <ShieldCheck
                size={25}
                className="shrink-0 text-green-400"
              />

              <div>
                <p className="text-sm font-semibold">
                  Secure Payment
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Your payment will be processed securely through our payment gateway.
                </p>
              </div>
            </div>

          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-2xl border border-white/10 bg-[#1B211D] p-6">

            <h2 className="mb-6 text-xl font-semibold">
              Order Summary
            </h2>

            <div className="space-y-5 text-sm">

              <div>
                <p className="text-xs text-gray-400">
                  ORDER ID
                </p>

                <p className="mt-1 font-semibold">
                  #{order.id}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  PRODUCT
                </p>

                <p className="mt-1 font-semibold">
                  {order.product_name}
                </p>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-400">
                  Quantity
                </span>

                <span>{order.quantity}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-400">
                  Subtotal
                </span>

                <span>
                  ₹{Number(order.pricing?.subtotal || 0).toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-400">
                  Discount
                </span>

                <span>
                  - ₹{Number(order.pricing?.discountAmount || 0).toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-400">
                  GST
                </span>

                <span>
                  ₹{Number(order.pricing?.gstAmount || 0).toFixed(2)}
                </span>
              </div>

              <div className="border-t border-white/10 pt-5">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total Payable</span>

                  <span className="text-[#FF642F]">
                    ₹{totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>

            </div>

            <button
              type="button"
              disabled
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF642F]/50 px-5 py-4 font-semibold text-white opacity-70"
            >
              <LockKeyhole size={17} />
              Payment Gateway Coming Next
            </button>

            <button
              onClick={() => navigate("/order-confirmation", {
                state: { order },
              })}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm text-gray-300 transition hover:bg-white/5"
            >
              <ArrowLeft size={17} />
              Back to Order
            </button>

          </div>

        </div>
      </div>
    </PageBackground>
  );
}

export default Payment;
