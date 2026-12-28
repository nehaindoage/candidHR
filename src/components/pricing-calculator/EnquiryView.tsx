/* eslint-disable @typescript-eslint/no-explicit-any */
// Converted from the supplied pricing UI. `v` holds the values from computePlan().
import { type ReactNode } from "react";

export function EnquiryView({ v }: { v: any }): ReactNode {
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
        <div
          style={{
            marginTop: "16px",
            display: "flex",
            flexWrap: "wrap",
            gap: "32px",
            alignItems: "flex-start",
          }}
        >
          <section
            aria-labelledby="eh"
            style={{
              flex: "999 1 520px",
              minWidth: "0",
              background: "#FFFFFF",
              border: "1px solid #E5E8F0",
              borderRadius: "16px",
              padding: "32px",
            }}
          >
            <p
              style={{
                margin: "0",
                fontSize: "13px",
                fontWeight: "600",
                color: "#5143DF",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              {"Enterprise"}
            </p>
            <h1
              id="eh"
              style={{
                margin: "6px 0 8px",
                fontSize: "30px",
                fontWeight: "800",
                color: "#171B4D",
                letterSpacing: "-0.02em",
              }}
            >
              {"Talk to our Enterprise team"}
            </h1>
            <p style={{ margin: "0 0 24px", fontSize: "15px", lineHeight: "1.5" }}>
              {
                "Tell us what you need. We'll come back with pricing for your organisation, usually within one working day."
              }
            </p>
            {v.sent && (
              <>
                <div
                  role="status"
                  style={{
                    padding: "20px",
                    borderRadius: "12px",
                    background: "#E6FAF9",
                    color: "#0B4F4C",
                  }}
                >
                  <strong style={{ fontSize: "16px" }}>{"Thanks — we've got your request."}</strong>
                  <div style={{ marginTop: "6px", fontSize: "14px", lineHeight: "1.5" }}>
                    {
                      "Your email app should open with the request; send it to reach our team. In the meantime, you can still buy your standard plan."
                    }
                  </div>
                  <a
                    href="/checkout"
                    style={{
                      marginTop: "10px",
                      display: "inline-flex",
                      minHeight: "44px",
                      alignItems: "center",
                      fontWeight: "600",
                      color: "#0B4F4C",
                    }}
                  >
                    {"Continue to purchase →"}
                  </a>
                </div>
              </>
            )}
            {v.notSent && (
              <>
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
                    {"Full name"}
                    <input
                      type="text"
                      autoComplete="name"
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
                    {"Company name"}
                    <input
                      type="text"
                      autoComplete="organization"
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
                    {"Business email"}
                    <input
                      type="email"
                      autoComplete="email"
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
                    {"Phone number"}
                    <input
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91"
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
                <fieldset style={{ margin: "22px 0 0", padding: "0", border: "none" }}>
                  <legend
                    style={{
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#171B4D",
                      marginBottom: "10px",
                    }}
                  >
                    {"Enterprise features you're interested in"}
                  </legend>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                      gap: "10px",
                    }}
                  >
                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        minHeight: "48px",
                        padding: "0 14px",
                        border: "1px solid #6557F5",
                        background: "#F4F3FF",
                        borderRadius: "10px",
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#171B4D",
                      }}
                    >
                      <input
                        type="checkbox"
                        style={{ width: "18px", height: "18px", accentColor: "#6557F5" }}
                        checked={v.ent.jp}
                        onChange={v.toggle.jp}
                      />
                      {"Job Portal Integration"}
                    </label>
                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        minHeight: "48px",
                        padding: "0 14px",
                        border: "1px solid #6557F5",
                        background: "#F4F3FF",
                        borderRadius: "10px",
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#171B4D",
                      }}
                    >
                      <input
                        type="checkbox"
                        style={{ width: "18px", height: "18px", accentColor: "#6557F5" }}
                        checked={v.ent.ats}
                        onChange={v.toggle.ats}
                      />
                      {"ATS Integration"}
                    </label>
                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        minHeight: "48px",
                        padding: "0 14px",
                        border: "1px solid #E5E8F0",
                        borderRadius: "10px",
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#171B4D",
                      }}
                    >
                      <input
                        type="checkbox"
                        style={{ width: "18px", height: "18px", accentColor: "#6557F5" }}
                        checked={v.ent.ds}
                        onChange={v.toggle.ds}
                      />
                      {"Deep Search – Global Talent Pool"}
                    </label>
                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        minHeight: "48px",
                        padding: "0 14px",
                        border: "1px solid #E5E8F0",
                        borderRadius: "10px",
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#171B4D",
                      }}
                    >
                      <input
                        type="checkbox"
                        style={{ width: "18px", height: "18px", accentColor: "#6557F5" }}
                        checked={v.ent.ag}
                        onChange={v.toggle.ag}
                      />
                      {"Agency Mode"}
                    </label>
                  </div>
                </fieldset>
                <label
                  style={{
                    marginTop: "18px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#171B4D",
                  }}
                >
                  {"Additional requirements "}
                  <span style={{ fontWeight: "400", color: "#5C6178" }}>{"(optional)"}</span>
                  <textarea
                    rows={4}
                    placeholder="e.g. which ATS you use, hiring locations, timelines"
                    style={{
                      padding: "12px",
                      border: "1px solid #C9CEDD",
                      borderRadius: "10px",
                      fontSize: "15px",
                      fontFamily: "inherit",
                      resize: "vertical",
                    }}
                  />
                </label>
                <button
                  type="button"
                  onClick={v.send}
                  style={{
                    marginTop: "22px",
                    minHeight: "52px",
                    padding: "0 28px",
                    borderRadius: "12px",
                    border: "none",
                    background: "#6557F5",
                    color: "#FFFFFF",
                    fontSize: "16px",
                    fontWeight: "700",
                    fontFamily: "inherit",
                    cursor: "pointer",
                  }}
                >
                  {"Send to Enterprise Sales"}
                </button>
                <p style={{ margin: "12px 0 0", fontSize: "12px", color: "#5C6178" }}>
                  {"We'll only use these details to reply to your enquiry. See our "}
                  <span>{"Privacy Policy"}</span>
                  {"."}
                </p>
              </>
            )}
          </section>
          <aside
            aria-labelledby="ah"
            style={{
              flex: "1 1 320px",
              maxWidth: "400px",
              minWidth: "0",
              background: "#171B4D",
              color: "#D7DAF0",
              borderRadius: "16px",
              padding: "24px",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <h2
              id="ah"
              style={{ margin: "0 0 4px", fontSize: "17px", fontWeight: "700", color: "#FFFFFF" }}
            >
              {"Sent with your enquiry"}
            </h2>
            <p style={{ margin: "0 0 16px", fontSize: "13px" }}>
              {"So our team doesn't need to ask again."}
            </p>
            <dl
              style={{
                margin: "0",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                fontSize: "14px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                <dt>{"Annual hiring volume"}</dt>
                <dd style={{ margin: "0", color: "#FFFFFF", fontWeight: "600" }}>
                  {v.effText}
                  {" hires"}
                </dd>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                <dt>{"Pricing model"}</dt>
                <dd style={{ margin: "0", color: "#FFFFFF", fontWeight: "600" }}>{v.modelName}</dd>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                <dt>{"Screening allowance"}</dt>
                <dd
                  style={{ margin: "0", color: "#FFFFFF", fontWeight: "600", textAlign: "right" }}
                >
                  {v.allowanceText}
                </dd>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                <dt>{"Users"}</dt>
                <dd style={{ margin: "0", color: "#FFFFFF", fontWeight: "600" }}>{v.users}</dd>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                <dt>{"WhatsApp"}</dt>
                <dd style={{ margin: "0", color: "#FFFFFF", fontWeight: "600" }}>{v.waText}</dd>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "12px",
                  paddingTop: "12px",
                  borderTop: "1px solid #343A80",
                }}
              >
                <dt>{"Estimated annual price"}</dt>
                <dd style={{ margin: "0", color: "#FFFFFF", fontWeight: "800" }}>
                  {v.recurringText}
                </dd>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                <dt>{"Estimate reference"}</dt>
              </div>
            </dl>
            <div
              style={{
                marginTop: "20px",
                paddingTop: "16px",
                borderTop: "1px solid #343A80",
                fontSize: "13px",
                lineHeight: "1.6",
              }}
            >
              {"Prefer to talk now?"}
              <br />
              <span style={{ color: "#FFFFFF", fontWeight: "600" }} />
              {" · "}
              <span style={{ color: "#FFFFFF", fontWeight: "600" }}>{"info@candidhr.ai"}</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
