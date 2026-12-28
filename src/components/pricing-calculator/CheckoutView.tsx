/* eslint-disable @typescript-eslint/no-explicit-any */
// Converted from the supplied pricing UI. `v` holds the values from computePlan().
import { Fragment, type ReactNode } from "react";

export function CheckoutView({ v }: { v: any }): ReactNode {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F7F8FC",
        fontFamily: "inherit",
        color: "#454B63",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 32px 80px" }}>
        <a
          href="/cost-per-hire-calculator"
          style={{ fontSize: "14px", fontWeight: "600", textDecoration: "none" }}
        >
          {"← Back to your plan"}
        </a>
        <h1
          style={{
            margin: "12px 0 20px",
            fontSize: "32px",
            fontWeight: "800",
            color: "#171B4D",
            letterSpacing: "-0.02em",
          }}
        >
          {"Complete your purchase"}
        </h1>
        <ol
          aria-label="Checkout progress"
          style={{
            margin: "0 0 28px",
            padding: "0",
            listStyle: "none",
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            fontSize: "14px",
            fontWeight: "600",
          }}
        >
          <li
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 14px",
              borderRadius: "999px",
              background: "#E6FAF9",
              color: "#0B4F4C",
            }}
          >
            {"✓ Review plan"}
          </li>
          <li
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 14px",
              borderRadius: "999px",
              background: "#E6FAF9",
              color: "#0B4F4C",
            }}
          >
            {"✓ Account"}
          </li>
          <li
            aria-current="step"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 14px",
              borderRadius: "999px",
              background: "#6557F5",
              color: "#FFFFFF",
            }}
          >
            {"3 · Company & billing"}
          </li>
          <li
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 14px",
              borderRadius: "999px",
              background: "#FFFFFF",
              border: "1px solid #E5E8F0",
              color: "#454B63",
            }}
          >
            {"4 · Pay"}
          </li>
          <li
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 14px",
              borderRadius: "999px",
              background: "#FFFFFF",
              border: "1px solid #E5E8F0",
              color: "#454B63",
            }}
          >
            {"5 · Get started"}
          </li>
        </ol>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-start" }}>
          <div
            style={{
              flex: "999 1 560px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <section
              aria-labelledby="ch"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E5E8F0",
                borderRadius: "16px",
                padding: "28px",
              }}
            >
              <h2
                id="ch"
                style={{
                  margin: "0 0 20px",
                  fontSize: "20px",
                  fontWeight: "700",
                  color: "#171B4D",
                }}
              >
                {"Company & billing details"}
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: "18px",
                }}
              >
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#171B4D",
                  }}
                >
                  {"Legal company name"}
                  <input
                    type="text"
                    placeholder="As registered"
                    style={{
                      height: "46px",
                      padding: "0 12px",
                      border: "1px solid #C9CEDD",
                      borderRadius: "10px",
                      fontSize: "15px",
                      fontFamily: "inherit",
                    }}
                  />
                </label>
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#171B4D",
                  }}
                >
                  {"Billing email"}
                  <input
                    type="email"
                    placeholder="accounts@yourcompany.com"
                    style={{
                      height: "46px",
                      padding: "0 12px",
                      border: "1px solid #C9CEDD",
                      borderRadius: "10px",
                      fontSize: "15px",
                      fontFamily: "inherit",
                    }}
                  />
                </label>
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#171B4D",
                  }}
                >
                  {"GSTIN "}
                  <span style={{ fontWeight: "400", color: "#5C6178" }}>{"(optional)"}</span>
                  <input
                    type="text"
                    placeholder="27ABCDE1234F1Z5"
                    style={{
                      height: "46px",
                      padding: "0 12px",
                      border: "1px solid #C9CEDD",
                      borderRadius: "10px",
                      fontSize: "15px",
                      fontFamily: "inherit",
                      textTransform: "uppercase",
                    }}
                  />
                  <span style={{ fontSize: "12px", fontWeight: "400", color: "#5C6178" }}>
                    {"Add it to claim input tax credit. We'll check the format and state code."}
                  </span>
                </label>
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#171B4D",
                  }}
                >
                  {"State (place of supply)"}
                  <select
                    style={{
                      height: "46px",
                      padding: "0 12px",
                      border: "1px solid #C9CEDD",
                      borderRadius: "10px",
                      fontSize: "15px",
                      fontFamily: "inherit",
                      background: "#FFFFFF",
                    }}
                  >
                    <option>{"Maharashtra"}</option>
                    <option>{"Karnataka"}</option>
                    <option>{"Delhi"}</option>
                  </select>
                  <span style={{ fontSize: "12px", fontWeight: "400", color: "#5C6178" }}>
                    {"Decides whether CGST + SGST or IGST applies"}
                  </span>
                </label>
                <label
                  style={{
                    gridColumn: "span 2",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#171B4D",
                  }}
                >
                  {"Billing address"}
                  <input
                    type="text"
                    placeholder="Street, area"
                    style={{
                      height: "46px",
                      padding: "0 12px",
                      border: "1px solid #C9CEDD",
                      borderRadius: "10px",
                      fontSize: "15px",
                      fontFamily: "inherit",
                    }}
                  />
                </label>
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#171B4D",
                  }}
                >
                  {"City"}
                  <input
                    type="text"
                    style={{
                      height: "46px",
                      padding: "0 12px",
                      border: "1px solid #C9CEDD",
                      borderRadius: "10px",
                      fontSize: "15px",
                      fontFamily: "inherit",
                    }}
                  />
                </label>
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#171B4D",
                  }}
                >
                  {"PIN code"}
                  <input
                    type="text"
                    inputMode="numeric"
                    style={{
                      height: "46px",
                      padding: "0 12px",
                      border: "1px solid #C9CEDD",
                      borderRadius: "10px",
                      fontSize: "15px",
                      fontFamily: "inherit",
                    }}
                  />
                </label>
              </div>
            </section>
            <section
              aria-labelledby="th"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E5E8F0",
                borderRadius: "16px",
                padding: "28px",
              }}
            >
              <h2
                id="th"
                style={{
                  margin: "0 0 14px",
                  fontSize: "20px",
                  fontWeight: "700",
                  color: "#171B4D",
                }}
              >
                {"Before you pay"}
              </h2>
              <ul
                style={{
                  margin: "0 0 16px",
                  paddingLeft: "20px",
                  fontSize: "14px",
                  lineHeight: "1.7",
                }}
              >
                <li>{"This is a 12-month subscription, paid annually in advance."}</li>
                <li>
                  {
                    "Your screening allowance is the most you can use in the year. We'll alert you at 75%, 90% and 100%."
                  }
                </li>
                <li>{"Extra usage is never charged without your approval."}</li>
                <li>{"The WhatsApp setup fee is charged once and not again at renewal."}</li>
              </ul>
              <label
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                  fontSize: "14px",
                  lineHeight: "1.5",
                  minHeight: "44px",
                }}
              >
                <input
                  type="checkbox"
                  style={{
                    width: "18px",
                    height: "18px",
                    marginTop: "2px",
                    accentColor: "#6557F5",
                    flex: "none",
                  }}
                />
                {"I agree to the "}
                <span>{"Terms and Conditions"}</span>
                {", "}
                <span>{"Subscription and Cancellation Policy"}</span>
                {" and "}
                <span>{"Refund Policy"}</span>
                {"."}
              </label>
            </section>
            <section
              aria-label="Payment states"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "16px",
              }}
            />
          </div>
          <aside
            aria-labelledby="oh"
            className="num"
            style={{
              flex: "1 1 360px",
              maxWidth: "420px",
              minWidth: "0",
              position: "sticky",
              top: "24px",
              background: "#FFFFFF",
              border: "1px solid #E5E8F0",
              borderRadius: "16px",
              boxShadow: "0 8px 24px rgba(23,27,77,0.06)",
              padding: "24px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2
                id="oh"
                style={{ margin: "0", fontSize: "18px", fontWeight: "700", color: "#171B4D" }}
              >
                {"Order summary"}
              </h2>
              <a href="/cost-per-hire-calculator" style={{ fontSize: "14px", fontWeight: "600" }}>
                {"Edit"}
              </a>
            </div>
            <div
              style={{
                marginTop: "12px",
                padding: "12px 14px",
                borderRadius: "10px",
                background: "#F7F8FC",
                fontSize: "13px",
                lineHeight: "1.6",
              }}
            >
              <strong>
                {v.modelName}
                {" · "}
                {v.effText}
                {" planned hires"}
              </strong>
            </div>
            <dl
              style={{
                margin: "0",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                fontSize: "14px",
              }}
            >
              {v.lines.map((line: any, i_line: number) => (
                <Fragment key={i_line}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <dt>
                      {line.label} {line.sub}
                    </dt>
                    <dd style={{ margin: "0", color: "#171B4D" }}>{line.amount}</dd>
                  </div>
                </Fragment>
              ))}
            </dl>
            <div
              style={{
                margin: "16px 0 0",
                paddingTop: "14px",
                borderTop: "1px solid #E5E8F0",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                fontSize: "14px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "8px",
                  alignItems: "center",
                }}
              >
                <label htmlFor="cp" style={{ fontWeight: "500" }}>
                  {"Coupon"}
                </label>
                <span style={{ display: "flex", gap: "6px" }}>
                  <input
                    id="cp"
                    type="text"
                    placeholder="Code"
                    style={{
                      width: "120px",
                      height: "40px",
                      padding: "0 10px",
                      border: "1px solid #C9CEDD",
                      borderRadius: "8px",
                      fontFamily: "inherit",
                      fontSize: "14px",
                    }}
                  />
                  <button
                    type="button"
                    style={{
                      height: "40px",
                      padding: "0 12px",
                      borderRadius: "8px",
                      border: "1px solid #C9CEDD",
                      background: "#FFFFFF",
                      fontFamily: "inherit",
                      fontWeight: "600",
                      color: "#171B4D",
                    }}
                  >
                    {"Apply"}
                  </button>
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{"Subtotal"}</span>
                <span style={{ color: "#171B4D", fontWeight: "600" }}>{v.firstYearText}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{"CGST @ 9%"}</span>
                <span style={{ color: "#171B4D" }}>{v.halfGstText}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{"SGST @ 9%"}</span>
                <span style={{ color: "#171B4D" }}>{v.halfGstText}</span>
              </div>
            </div>
            <div
              style={{
                marginTop: "14px",
                padding: "14px 16px",
                borderRadius: "12px",
                background: "#171B4D",
                color: "#FFFFFF",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontWeight: "600" }}>{"Payable today"}</span>
              <span style={{ fontSize: "22px", fontWeight: "800" }}>{v.payTodayText}</span>
            </div>
            <div
              style={{
                marginTop: "10px",
                fontSize: "13px",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>{"Renewal estimate (excl. GST)"}</span>
              <strong style={{ color: "#171B4D" }}>{v.recurringText}</strong>
            </div>
            <button
              type="button"
              style={{
                marginTop: "18px",
                width: "100%",
                minHeight: "52px",
                borderRadius: "12px",
                border: "none",
                background: "#6557F5",
                color: "#FFFFFF",
                fontSize: "16px",
                fontWeight: "700",
                fontFamily: "inherit",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
              onClick={v.pay}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="11" width="16" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              {"Pay "}
              {v.payTodayText}
              {" securely"}
            </button>
            {v.payNotice && (
              <>
                <p role="status">
                  {
                    "Online payment is not connected yet. Email info@candidhr.ai to complete your purchase."
                  }
                </p>
              </>
            )}
            <p
              style={{
                margin: "10px 0 0",
                fontSize: "12px",
                lineHeight: "1.5",
                color: "#5C6178",
                textAlign: "center",
              }}
            >
              {
                "Payments are handled by Razorpay. We never store your card details. Prices are checked again on our server before you pay."
              }
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
