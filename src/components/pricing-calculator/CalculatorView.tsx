/* eslint-disable @typescript-eslint/no-explicit-any */
// Converted from the supplied pricing UI. `v` holds the values from computePlan().
import { Fragment, type ReactNode } from "react";
import { css } from "./css";

export function CalculatorView({ v }: { v: any }): ReactNode {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F7F8FC",
        fontFamily: "inherit",
      }}
    >
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "48px 32px 24px" }}>
        <p
          style={{
            margin: "0 0 12px",
            fontSize: "14px",
            fontWeight: "600",
            color: "#5143DF",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          {"Pricing"}
        </p>
        <h1
          style={{
            margin: "0",
            fontSize: "48px",
            lineHeight: "1.1",
            fontWeight: "800",
            color: "#171B4D",
            letterSpacing: "-0.03em",
          }}
        >
          {"Build Your Hiring Plan"}
        </h1>
        <p
          style={{
            margin: "16px 0 0",
            fontSize: "19px",
            lineHeight: "1.5",
            color: "#454B63",
            maxWidth: "640px",
          }}
        >
          {"Tell us about your hiring needs. We'll help you find the right plan for your business."}
        </p>
        <p
          style={{
            margin: "12px 0 0",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "15px",
            fontWeight: "600",
            color: "#171B4D",
            background: "#E6FAF9",
            borderRadius: "999px",
            padding: "6px 14px",
          }}
        >
          {"Pay for what you need. Scale as you grow."}
        </p>
        <ol
          aria-label="Steps"
          style={{
            margin: "28px 0 0",
            padding: "0",
            listStyle: "none",
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          <li>
            <a
              href="#step1"
              style={{
                display: "inline-block",
                padding: "8px 14px",
                borderRadius: "999px",
                background: "#FFFFFF",
                border: "1px solid #E5E8F0",
                color: "#171B4D",
                textDecoration: "none",
              }}
            >
              {"1 · Hiring needs"}
            </a>
          </li>
          <li>
            <a
              href="#step2"
              style={{
                display: "inline-block",
                padding: "8px 14px",
                borderRadius: "999px",
                background: "#FFFFFF",
                border: "1px solid #E5E8F0",
                color: "#171B4D",
                textDecoration: "none",
              }}
            >
              {"2 · Pricing model"}
            </a>
          </li>
          <li>
            <a
              href="#step3"
              style={{
                display: "inline-block",
                padding: "8px 14px",
                borderRadius: "999px",
                background: "#FFFFFF",
                border: "1px solid #E5E8F0",
                color: "#171B4D",
                textDecoration: "none",
              }}
            >
              {"3 · Customise"}
            </a>
          </li>
          <li>
            <a
              href="#step4"
              style={{
                display: "inline-block",
                padding: "8px 14px",
                borderRadius: "999px",
                background: "#FFFFFF",
                border: "1px solid #E5E8F0",
                color: "#171B4D",
                textDecoration: "none",
              }}
            >
              {"4 · Enterprise"}
            </a>
          </li>
          <li>
            <a
              href="#step5"
              style={{
                display: "inline-block",
                padding: "8px 14px",
                borderRadius: "999px",
                background: "#FFFFFF",
                border: "1px solid #E5E8F0",
                color: "#171B4D",
                textDecoration: "none",
              }}
            >
              {"5 · What's included"}
            </a>
          </li>
        </ol>
      </section>
      <main
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "8px 32px 80px",
          display: "flex",
          flexWrap: "wrap",
          gap: "32px",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            flex: "999 1 560px",
            minWidth: "0",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <section
            id="step1"
            aria-labelledby="s1h"
            style={{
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
              {"Step 1"}
            </p>
            <h2
              id="s1h"
              style={{ margin: "6px 0 4px", fontSize: "24px", fontWeight: "700", color: "#171B4D" }}
            >
              {"Tell us about your hiring needs"}
            </h2>
            <p style={{ margin: "0 0 24px", fontSize: "15px" }}>
              {"Fill in at least one. We'll work out your annual hiring volume."}
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "20px",
              }}
            >
              <label
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#171B4D",
                }}
              >
                {"Number of employees "}
                <input
                  type="number"
                  min="0"
                  step="1"
                  inputMode="numeric"
                  placeholder="e.g. 500"
                  value={v.emp}
                  onChange={v.onEmp}
                  style={{
                    height: "48px",
                    padding: "0 14px",
                    border: "1px solid #C9CEDD",
                    borderRadius: "10px",
                    fontSize: "17px",
                    fontFamily: "inherit",
                    color: "#171B4D",
                  }}
                />
                <span style={{ fontWeight: "400", fontSize: "13px", color: "#5C6178" }}>
                  {"Your current workforce size"}
                </span>
              </label>
              <label
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#171B4D",
                }}
              >
                {"Expected hires per year "}
                <input
                  type="number"
                  min="0"
                  step="1"
                  inputMode="numeric"
                  placeholder="e.g. 80"
                  value={v.hires}
                  onChange={v.onHires}
                  style={{
                    height: "48px",
                    padding: "0 14px",
                    border: "1px solid #C9CEDD",
                    borderRadius: "10px",
                    fontSize: "17px",
                    fontFamily: "inherit",
                    color: "#171B4D",
                  }}
                />
                <span style={{ fontWeight: "400", fontSize: "13px", color: "#5C6178" }}>
                  {"People you plan to hire in the next 12 months"}
                </span>
              </label>
            </div>
            {v.inputError && (
              <>
                <p
                  role="alert"
                  style={{
                    margin: "16px 0 0",
                    padding: "12px 14px",
                    borderRadius: "10px",
                    background: "#FDECEC",
                    color: "#9B1C1C",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  {v.inputErrorText}
                </p>
              </>
            )}
            <div
              style={{
                marginTop: "24px",
                padding: "20px 24px",
                borderRadius: "12px",
                background: "#F4F3FF",
                display: "flex",
                alignItems: "center",
                gap: "24px",
                flexWrap: "wrap",
              }}
            >
              <div style={{ flex: "0 0 auto" }}>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#5143DF",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  {"Effective annual hiring volume "}
                  <button
                    type="button"
                    aria-label="How is this calculated?"
                    title="Your estimated hiring plan is based on the greater of your expected annual hires or 20% of your current workforce."
                    style={{
                      width: "24px",
                      height: "24px",
                      padding: "0",
                      border: "none",
                      background: "transparent",
                      color: "#5143DF",
                      cursor: "help",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 16v-4M12 8h.01" />
                    </svg>
                  </button>
                </div>
                <div
                  className="num"
                  style={{
                    fontSize: "44px",
                    fontWeight: "800",
                    color: "#171B4D",
                    lineHeight: "1.1",
                  }}
                >
                  {v.effText}{" "}
                  <span style={{ fontSize: "18px", fontWeight: "600", color: "#454B63" }}>
                    {"hires / year"}
                  </span>
                </div>
              </div>
              <div
                style={{
                  flex: "1 1 260px",
                  fontSize: "14px",
                  lineHeight: "1.55",
                  color: "#454B63",
                }}
              >
                <div className="num">{v.effExplain}</div>
                {v.floorApplied && (
                  <>
                    <div style={{ marginTop: "6px", color: "#171B4D", fontWeight: "600" }}>
                      {v.floorNote}
                    </div>
                  </>
                )}
                <div style={{ marginTop: "6px", fontSize: "13px", color: "#5C6178" }}>
                  {
                    "Your estimated hiring plan is based on the greater of your expected annual hires or 20% of your current workforce."
                  }
                </div>
              </div>
            </div>
          </section>
          <section
            id="step2"
            aria-labelledby="s2h"
            style={{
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
              {"Step 2"}
            </p>
            <h2
              id="s2h"
              style={{
                margin: "6px 0 20px",
                fontSize: "24px",
                fontWeight: "700",
                color: "#171B4D",
              }}
            >
              {"Choose your pricing model"}
            </h2>
            <div
              role="group"
              aria-label="Pricing model"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "16px",
              }}
            >
              <button
                type="button"
                aria-pressed={v.isHireAria}
                onClick={v.pickHire}
                style={css(v.cardHireStyle)}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span style={{ fontSize: "18px", fontWeight: "700", color: "#171B4D" }}>
                    {"Per Hire Pricing"}
                  </span>
                  <span style={css(v.radioHire)} />
                </div>
                <div style={{ marginTop: "4px", fontSize: "14px", color: "#454B63" }}>
                  {"Predictable pricing for your hiring needs."}
                </div>
                <div
                  style={{
                    marginTop: "16px",
                    fontSize: "30px",
                    fontWeight: "800",
                    color: "#171B4D",
                  }}
                >
                  {"₹3,320 "}
                  <span style={{ fontSize: "15px", fontWeight: "500", color: "#454B63" }}>
                    {"per planned hire / year"}
                  </span>
                </div>
                <div style={{ marginTop: "8px", fontSize: "13px", color: "#5C6178" }}>
                  {
                    "Prepaid plan with screening allowances. Not a fee charged when a candidate joins."
                  }
                </div>
              </button>
              <button
                type="button"
                aria-pressed={v.isCandAria}
                onClick={v.pickCand}
                style={css(v.cardCandStyle)}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span style={{ fontSize: "18px", fontWeight: "700", color: "#171B4D" }}>
                    {"Per Candidate Screening"}
                  </span>
                  <span style={css(v.radioCand)} />
                </div>
                <div style={{ marginTop: "4px", fontSize: "14px", color: "#454B63" }}>
                  {"Pay for the screening volume you need."}
                </div>
                <div
                  style={{
                    marginTop: "16px",
                    fontSize: "30px",
                    fontWeight: "800",
                    color: "#171B4D",
                  }}
                >
                  {"from ₹18 "}
                  <span style={{ fontSize: "15px", fontWeight: "500", color: "#454B63" }}>
                    {"per candidate"}
                  </span>
                </div>
                <div style={{ marginTop: "8px", fontSize: "13px", color: "#5C6178" }}>
                  {"Set each screening activity's volume yourself."}
                </div>
              </button>
            </div>
            {v.isHire && (
              <>
                <div style={{ marginTop: "28px" }}>
                  <h3
                    style={{
                      margin: "0 0 4px",
                      fontSize: "17px",
                      fontWeight: "700",
                      color: "#171B4D",
                    }}
                  >
                    {"Your included screening allowance"}
                  </h3>
                  <p className="num" style={{ margin: "0 0 16px", fontSize: "14px" }}>
                    {"For "}
                    {v.effText}
                    {" planned hires, per subscription year."}
                  </p>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                      gap: "12px",
                    }}
                  >
                    <div
                      style={{ border: "1px solid #E5E8F0", borderRadius: "12px", padding: "16px" }}
                    >
                      <div style={{ fontSize: "13px", color: "#5C6178" }}>
                        {"AI Resume Screening"}
                      </div>
                      <div
                        className="num"
                        style={{ fontSize: "28px", fontWeight: "800", color: "#171B4D" }}
                      >
                        {v.aRText}
                      </div>
                      <div style={{ fontSize: "12px", color: "#5C6178" }}>{"50 per hire"}</div>
                    </div>
                    <div
                      style={{ border: "1px solid #E5E8F0", borderRadius: "12px", padding: "16px" }}
                    >
                      <div style={{ fontSize: "13px", color: "#5C6178" }}>
                        {"Candidate Assessments"}
                      </div>
                      <div
                        className="num"
                        style={{ fontSize: "28px", fontWeight: "800", color: "#171B4D" }}
                      >
                        {v.aAText}
                      </div>
                      <div style={{ fontSize: "12px", color: "#5C6178" }}>{"25 per hire"}</div>
                    </div>
                    <div
                      style={{ border: "1px solid #E5E8F0", borderRadius: "12px", padding: "16px" }}
                    >
                      <div style={{ fontSize: "13px", color: "#5C6178" }}>
                        {"Candidate Interviews"}
                      </div>
                      <div
                        className="num"
                        style={{ fontSize: "28px", fontWeight: "800", color: "#171B4D" }}
                      >
                        {v.aIText}
                      </div>
                      <div style={{ fontSize: "12px", color: "#5C6178" }}>{"15 per hire"}</div>
                    </div>
                  </div>
                  <p style={{ margin: "12px 0 0", fontSize: "13px", color: "#5C6178" }}>
                    {
                      "These are the most you can use in your subscription year. They are not unlimited, and they don't guarantee a successful hire."
                    }
                  </p>
                  <h3
                    style={{
                      margin: "28px 0 4px",
                      fontSize: "17px",
                      fontWeight: "700",
                      color: "#171B4D",
                    }}
                  >
                    {"Interview type"}
                  </h3>
                  <p style={{ margin: "0 0 12px", fontSize: "14px" }}>
                    {
                      "Included interviews are Automated Video Interviews. AI Interviews add ₹100 each."
                    }
                  </p>
                  <div
                    role="group"
                    aria-label="Interview type"
                    style={{
                      display: "inline-flex",
                      padding: "4px",
                      background: "#F7F8FC",
                      border: "1px solid #E5E8F0",
                      borderRadius: "12px",
                      gap: "4px",
                      flexWrap: "wrap",
                    }}
                  >
                    <button
                      type="button"
                      aria-pressed={v.ivVideoAria}
                      onClick={v.ivVideo}
                      style={css(v.segVideo)}
                    >
                      {"Automated Video"}
                    </button>
                    <button
                      type="button"
                      aria-pressed={v.ivAiAria}
                      onClick={v.ivAi}
                      style={css(v.segAi)}
                    >
                      {"AI Interview"}
                    </button>
                    <button
                      type="button"
                      aria-pressed={v.ivBothAria}
                      onClick={v.ivBoth}
                      style={css(v.segBoth)}
                    >
                      {"Both"}
                    </button>
                  </div>
                  {v.ivIsBoth && (
                    <>
                      <div
                        style={{
                          marginTop: "16px",
                          display: "grid",
                          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                          gap: "16px",
                          maxWidth: "520px",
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
                          {"AI Interviews "}
                          <input
                            type="number"
                            min="0"
                            value={v.aiCount}
                            onChange={v.onAiCount}
                            style={{
                              height: "44px",
                              padding: "0 12px",
                              border: "1px solid #C9CEDD",
                              borderRadius: "10px",
                              fontSize: "16px",
                              fontFamily: "inherit",
                              color: "#171B4D",
                            }}
                          />
                        </label>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "6px",
                            fontSize: "14px",
                            fontWeight: "600",
                            color: "#171B4D",
                          }}
                        >
                          {"Automated Video Interviews "}
                          <div
                            className="num"
                            style={{
                              height: "44px",
                              display: "flex",
                              alignItems: "center",
                              padding: "0 12px",
                              borderRadius: "10px",
                              background: "#F7F8FC",
                              fontSize: "16px",
                              fontWeight: "600",
                            }}
                          >
                            {v.vidText}
                          </div>
                        </div>
                      </div>
                      {v.aiOver && (
                        <>
                          <p
                            role="alert"
                            className="num"
                            style={{
                              margin: "8px 0 0",
                              fontSize: "13px",
                              color: "#9B1C1C",
                              fontWeight: "500",
                            }}
                          >
                            {v.aiOverText}
                          </p>
                        </>
                      )}
                      <p style={{ margin: "8px 0 0", fontSize: "13px", color: "#5C6178" }}>
                        {"A candidate who takes both interview types counts as two interviews."}
                      </p>
                    </>
                  )}
                  <div
                    className="num"
                    style={{
                      marginTop: "16px",
                      padding: "12px 16px",
                      borderRadius: "10px",
                      background: "#F7F8FC",
                      fontSize: "14px",
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "12px",
                      flexWrap: "wrap",
                    }}
                  >
                    <span>
                      {"AI Interview upgrade: "}
                      {v.aiUsedText}
                      {" × ₹100"}
                    </span>
                    <strong style={{ color: "#171B4D" }}>
                      {v.upgradeText}
                      {" / year"}
                    </strong>
                  </div>
                </div>
              </>
            )}
            {v.isCand && (
              <>
                <div style={{ marginTop: "28px" }}>
                  <h3
                    style={{
                      margin: "0 0 4px",
                      fontSize: "17px",
                      fontWeight: "700",
                      color: "#171B4D",
                    }}
                  >
                    {"Set your annual screening volume"}
                  </h3>
                  <p style={{ margin: "0 0 12px", fontSize: "14px" }}>
                    {
                      "We've suggested volumes from your hiring plan. Change any of them, or set one to 0 if you don't need it."
                    }
                  </p>
                  <div
                    role="group"
                    aria-label="Interview types to include"
                    style={{
                      display: "flex",
                      gap: "20px",
                      flexWrap: "wrap",
                      marginBottom: "8px",
                      fontSize: "14px",
                      fontWeight: "500",
                      color: "#171B4D",
                    }}
                  >
                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        minHeight: "44px",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={v.useV}
                        onChange={v.toggleV}
                        style={{ width: "18px", height: "18px", accentColor: "#6557F5" }}
                      />
                      {"Automated Video Interview"}
                    </label>
                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        minHeight: "44px",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={v.useI}
                        onChange={v.toggleI}
                        style={{ width: "18px", height: "18px", accentColor: "#6557F5" }}
                      />
                      {"AI Interview"}
                    </label>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      border: "1px solid #E5E8F0",
                      borderRadius: "12px",
                    }}
                  >
                    {v.candRows.map((row: any, i_row: number) => (
                      <Fragment key={i_row}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "16px",
                            padding: "16px 20px",
                            borderBottom: "1px solid #E5E8F0",
                            flexWrap: "wrap",
                          }}
                        >
                          <div style={{ flex: "1 1 180px", minWidth: "0" }}>
                            <div style={{ fontSize: "15px", fontWeight: "600", color: "#171B4D" }}>
                              {row.label}
                            </div>
                            <div style={{ fontSize: "13px", color: "#5C6178" }}>
                              {row.priceText}
                              {" per candidate"}
                            </div>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                              flex: "1 1 260px",
                            }}
                          >
                            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                              <button
                                type="button"
                                aria-label={row.decLabel}
                                onClick={row.dec}
                                style={{
                                  width: "44px",
                                  height: "44px",
                                  border: "1px solid #C9CEDD",
                                  borderRadius: "10px",
                                  background: "#FFFFFF",
                                  fontSize: "20px",
                                  color: "#171B4D",
                                  cursor: "pointer",
                                }}
                              >
                                {"−"}
                              </button>
                              <input
                                type="number"
                                min="0"
                                aria-label={row.label}
                                value={row.value}
                                onChange={row.onChange}
                                style={{
                                  width: "110px",
                                  height: "44px",
                                  padding: "0 10px",
                                  border: "1px solid #C9CEDD",
                                  borderRadius: "10px",
                                  fontSize: "16px",
                                  fontFamily: "inherit",
                                  textAlign: "center",
                                  color: "#171B4D",
                                }}
                              />
                              <button
                                type="button"
                                aria-label={row.incLabel}
                                onClick={row.inc}
                                style={{
                                  width: "44px",
                                  height: "44px",
                                  border: "1px solid #C9CEDD",
                                  borderRadius: "10px",
                                  background: "#FFFFFF",
                                  fontSize: "20px",
                                  color: "#171B4D",
                                  cursor: "pointer",
                                }}
                              >
                                {"+"}
                              </button>
                            </div>
                            <input
                              type="range"
                              min="0"
                              max={row.max}
                              step={row.step}
                              value={row.value}
                              onChange={row.onChange}
                              aria-label={row.sliderLabel}
                              style={{ width: "100%" }}
                            />
                          </div>
                          <div
                            className="num"
                            style={{
                              flex: "0 0 120px",
                              textAlign: "right",
                              fontSize: "16px",
                              fontWeight: "700",
                              color: "#171B4D",
                            }}
                          >
                            {row.costText}
                          </div>
                        </div>
                      </Fragment>
                    ))}
                    <div
                      className="num"
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "16px 20px",
                        background: "#F7F8FC",
                        borderRadius: "0 0 12px 12px",
                        fontSize: "16px",
                        fontWeight: "700",
                        color: "#171B4D",
                      }}
                    >
                      <span>{"Annual screening cost"}</span>
                      <span>{v.candTotalText}</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </section>
          <section
            aria-labelledby="cmph"
            style={{
              background: "#FFFFFF",
              border: "1px solid #E5E8F0",
              borderRadius: "16px",
              padding: "32px",
            }}
          >
            <h2
              id="cmph"
              style={{ margin: "0 0 4px", fontSize: "22px", fontWeight: "700", color: "#171B4D" }}
            >
              {"Compare both models"}
            </h2>
            <p style={{ margin: "0 0 16px", fontSize: "14px" }}>
              {"Same screening coverage, priced both ways. Updates as you change your plan."}
            </p>
            <div
              role="status"
              style={{
                padding: "16px 20px",
                borderRadius: "12px",
                background: "#E6FAF9",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0E6E6A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "2px" }}
                >
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                <div
                  className="num"
                  style={{ fontSize: "15px", color: "#0B4F4C", lineHeight: "1.5" }}
                >
                  <strong>{v.saveHeadline}</strong>
                  <br />
                  {v.saveSub}
                </div>
              </div>
              {v.showSwitch && (
                <>
                  <button
                    type="button"
                    onClick={v.switchToBest}
                    style={{
                      minHeight: "44px",
                      padding: "0 16px",
                      borderRadius: "10px",
                      border: "1px solid #0E6E6A",
                      background: "#FFFFFF",
                      color: "#0B4F4C",
                      fontWeight: "600",
                      fontSize: "14px",
                      fontFamily: "inherit",
                      cursor: "pointer",
                    }}
                  >
                    {v.switchLabel}
                  </button>
                </>
              )}
            </div>
            {v.hasShortfall && (
              <>
                <p
                  className="num"
                  style={{
                    margin: "12px 0 0",
                    padding: "12px 16px",
                    borderRadius: "10px",
                    background: "#FFF6E5",
                    color: "#7A4B00",
                    fontSize: "14px",
                    lineHeight: "1.5",
                  }}
                >
                  {v.shortfallText}
                </p>
              </>
            )}
            <div style={{ marginTop: "20px", overflowX: "auto" }}>
              <table
                className="num"
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "14px",
                  minWidth: "520px",
                }}
              >
                <thead>
                  <tr>
                    <th
                      scope="col"
                      style={{
                        textAlign: "left",
                        padding: "10px 12px",
                        color: "#5C6178",
                        fontWeight: "600",
                        borderBottom: "1px solid #E5E8F0",
                      }}
                    />
                    <th
                      scope="col"
                      style={{
                        textAlign: "right",
                        padding: "10px 12px",
                        color: "#171B4D",
                        fontWeight: "700",
                        borderBottom: "1px solid #E5E8F0",
                      }}
                    >
                      {"Per Hire"}
                    </th>
                    <th
                      scope="col"
                      style={{
                        textAlign: "right",
                        padding: "10px 12px",
                        color: "#171B4D",
                        fontWeight: "700",
                        borderBottom: "1px solid #E5E8F0",
                      }}
                    >
                      {"Per Candidate"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {v.cmpRows.map((r: any, i_r: number) => (
                    <Fragment key={i_r}>
                      <tr style={css(r.rowStyle)}>
                        <th
                          scope="row"
                          style={{
                            textAlign: "left",
                            padding: "10px 12px",
                            fontWeight: "500",
                            borderBottom: "1px solid #EEF0F5",
                          }}
                        >
                          {r.label}
                        </th>
                        <td
                          style={{
                            textAlign: "right",
                            padding: "10px 12px",
                            borderBottom: "1px solid #EEF0F5",
                          }}
                        >
                          {r.hire}
                        </td>
                        <td
                          style={{
                            textAlign: "right",
                            padding: "10px 12px",
                            borderBottom: "1px solid #EEF0F5",
                          }}
                        >
                          {r.cand}
                        </td>
                      </tr>
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section
            id="step3"
            aria-labelledby="s3h"
            style={{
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
              {"Step 3 · Optional"}
            </p>
            <h2
              id="s3h"
              style={{
                margin: "6px 0 20px",
                fontSize: "24px",
                fontWeight: "700",
                color: "#171B4D",
              }}
            >
              {"Customise your subscription"}
            </h2>
            <div
              style={{ border: "1px solid #E5E8F0", borderRadius: "12px", padding: "20px 24px" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "16px",
                  alignItems: "flex-start",
                }}
              >
                <div style={{ display: "flex", gap: "14px" }}>
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      flex: "none",
                      borderRadius: "10px",
                      background: "#E6FAF9",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0E6E6A"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2-5.6A8.4 8.4 0 1 1 21 11.5Z" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: "17px", fontWeight: "700", color: "#171B4D" }}>
                      {"WhatsApp Communication"}
                    </div>
                    <div style={{ fontSize: "14px", marginTop: "4px", lineHeight: "1.5" }}>
                      {
                        "Automate candidate communication, interview invitations, reminders and recruitment updates through WhatsApp."
                      }
                    </div>
                    <div style={{ fontSize: "13px", marginTop: "6px", color: "#5C6178" }}>
                      {"₹10,000 one-time setup · ₹5 per applicant"}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={v.waAria}
                  aria-label="Add WhatsApp Communication"
                  onClick={v.toggleWa}
                  style={css(v.waTrack)}
                >
                  <span style={css(v.waKnob)} />
                </button>
              </div>
              {v.waOn && (
                <>
                  <div
                    style={{
                      marginTop: "20px",
                      paddingTop: "20px",
                      borderTop: "1px solid #E5E8F0",
                      display: "flex",
                      gap: "24px",
                      flexWrap: "wrap",
                      alignItems: "flex-end",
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
                        flex: "1 1 280px",
                      }}
                    >
                      {"Expected number of applicants receiving WhatsApp communication annually "}
                      <input
                        type="number"
                        min="0"
                        value={v.waNVal}
                        onChange={v.onWaN}
                        style={{
                          height: "44px",
                          padding: "0 12px",
                          border: "1px solid #C9CEDD",
                          borderRadius: "10px",
                          fontSize: "16px",
                          fontFamily: "inherit",
                          color: "#171B4D",
                          maxWidth: "220px",
                        }}
                      />
                      <span style={{ fontSize: "12px", fontWeight: "400", color: "#5C6178" }}>
                        {"Defaults to your resume screening volume"}
                      </span>
                    </label>
                    <div
                      className="num"
                      style={{
                        flex: "1 1 240px",
                        fontSize: "14px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span>
                          <span
                            style={{
                              fontSize: "11px",
                              fontWeight: "700",
                              padding: "2px 6px",
                              borderRadius: "4px",
                              background: "#F4F3FF",
                              color: "#5143DF",
                              marginRight: "6px",
                            }}
                          >
                            {"ONE-TIME"}
                          </span>
                          {"Setup fee"}
                        </span>
                        <strong style={{ color: "#171B4D" }}>{"₹10,000"}</strong>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span>
                          <span
                            style={{
                              fontSize: "11px",
                              fontWeight: "700",
                              padding: "2px 6px",
                              borderRadius: "4px",
                              background: "#E6FAF9",
                              color: "#0B4F4C",
                              marginRight: "6px",
                            }}
                          >
                            {"YEARLY"}
                          </span>
                          {"Usage"}
                        </span>
                        <strong style={{ color: "#171B4D" }}>{v.waUsageText}</strong>
                      </div>
                      <div style={{ fontSize: "12px", color: "#5C6178" }}>
                        {"The setup fee is not charged again at renewal."}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
            <div
              style={{
                marginTop: "16px",
                border: "1px solid #E5E8F0",
                borderRadius: "12px",
                padding: "20px 24px",
                display: "flex",
                justifyContent: "space-between",
                gap: "20px",
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", gap: "14px" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "10px",
                    background: "#F4F3FF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#5143DF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: "17px", fontWeight: "700", color: "#171B4D" }}>
                    {"Login users"}
                  </div>
                  <div style={{ fontSize: "14px", marginTop: "4px" }}>
                    {"3 user accounts included with your subscription."}
                  </div>
                  <div
                    className="num"
                    style={{ fontSize: "13px", marginTop: "6px", color: "#5C6178" }}
                  >
                    {v.usersNote}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <button
                  type="button"
                  aria-label="Remove a user"
                  onClick={v.userDec}
                  style={{
                    width: "44px",
                    height: "44px",
                    border: "1px solid #C9CEDD",
                    borderRadius: "10px",
                    background: "#FFFFFF",
                    fontSize: "20px",
                    color: "#171B4D",
                    cursor: "pointer",
                  }}
                >
                  {"−"}
                </button>
                <div
                  className="num"
                  aria-live="polite"
                  style={{ minWidth: "72px", textAlign: "center" }}
                >
                  <div style={{ fontSize: "24px", fontWeight: "800", color: "#171B4D" }}>
                    {v.users}
                  </div>
                  <div style={{ fontSize: "12px", color: "#5C6178" }}>{"total users"}</div>
                </div>
                <button
                  type="button"
                  aria-label="Add a user"
                  onClick={v.userInc}
                  style={{
                    width: "44px",
                    height: "44px",
                    border: "1px solid #C9CEDD",
                    borderRadius: "10px",
                    background: "#FFFFFF",
                    fontSize: "20px",
                    color: "#171B4D",
                    cursor: "pointer",
                  }}
                >
                  {"+"}
                </button>
              </div>
            </div>
          </section>
          <section
            id="step4"
            aria-labelledby="s4h"
            style={{
              background: "#171B4D",
              borderRadius: "16px",
              padding: "32px",
              color: "#D7DAF0",
            }}
          >
            <p
              style={{
                margin: "0",
                fontSize: "13px",
                fontWeight: "600",
                color: "#39D6D0",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              {"Step 4 · Enterprise"}
            </p>
            <h2
              id="s4h"
              style={{ margin: "6px 0 6px", fontSize: "24px", fontWeight: "700", color: "#FFFFFF" }}
            >
              {"Unlock More with CandidHR.ai Enterprise"}
            </h2>
            <p style={{ margin: "0 0 20px", fontSize: "15px", color: "#D7DAF0" }}>
              {
                "Enterprise features are available through customized pricing based on your organization's requirements."
              }
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "16px",
              }}
            >
              {v.entItems.map((e: any, i_e: number) => (
                <Fragment key={i_e}>
                  <div
                    style={{
                      background: "#222766",
                      border: "1px solid #343A80",
                      borderRadius: "12px",
                      padding: "20px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "10px",
                        background: "#2C3278",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {e.i1 && (
                        <>
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#39D6D0"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <rect x="3" y="4" width="18" height="16" rx="2" />
                            <path d="M3 9h18M8 14h8" />
                          </svg>
                        </>
                      )}
                      {e.i2 && (
                        <>
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#39D6D0"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M9 7H6a4 4 0 0 0 0 8h3M15 7h3a4 4 0 0 1 0 8h-3M8 11h8" />
                          </svg>
                        </>
                      )}
                      {e.i3 && (
                        <>
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#39D6D0"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <circle cx="11" cy="11" r="7" />
                            <path d="m21 21-4.3-4.3M4 11h14M11 4a11 11 0 0 1 0 14" />
                          </svg>
                        </>
                      )}
                      {e.i4 && (
                        <>
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#39D6D0"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <rect x="3" y="7" width="18" height="13" rx="2" />
                            <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
                          </svg>
                        </>
                      )}
                    </div>
                    <div style={{ fontSize: "17px", fontWeight: "700", color: "#FFFFFF" }}>
                      {e.name}
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        lineHeight: "1.5",
                        color: "#D7DAF0",
                        flexGrow: "1",
                      }}
                    >
                      {e.desc}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "8px",
                        flexWrap: "wrap",
                      }}
                    >
                      <label
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "14px",
                          color: "#FFFFFF",
                          minHeight: "44px",
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={e.checked}
                          onChange={e.toggle}
                          style={{ width: "18px", height: "18px", accentColor: "#39D6D0" }}
                        />
                        {"I'm interested"}
                      </label>
                      <a
                        href="/enterprise-enquiry"
                        style={{
                          fontSize: "14px",
                          fontWeight: "600",
                          color: "#39D6D0",
                          textDecoration: "none",
                          minHeight: "44px",
                          display: "inline-flex",
                          alignItems: "center",
                        }}
                      >
                        {"Contact Enterprise Sales →"}
                      </a>
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
            <p className="num" style={{ margin: "20px 0 0", fontSize: "14px", color: "#D7DAF0" }}>
              {v.entNote}
              {" You can still buy the standard plan today — no need to wait for a sales call."}
            </p>
          </section>
          <section
            id="step5"
            aria-labelledby="s5h"
            style={{
              background: "#FFFFFF",
              border: "1px solid #E5E8F0",
              borderRadius: "16px",
              padding: "32px",
            }}
          >
            <h2
              id="s5h"
              style={{ margin: "0 0 16px", fontSize: "24px", fontWeight: "700", color: "#171B4D" }}
            >
              {"What's Included in Your Subscription"}
            </h2>
            <ul
              style={{
                margin: "0",
                padding: "0",
                listStyle: "none",
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "12px 24px",
                fontSize: "15px",
              }}
            >
              <li style={{ display: "flex", gap: "10px" }}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0E6E6A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none" }}
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {"Three login users included"}
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0E6E6A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none" }}
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {"Access to the screening and interview capabilities you buy"}
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0E6E6A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none" }}
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {"Candidate screening workflows"}
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0E6E6A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none" }}
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {"Screening results and candidate reports"}
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0E6E6A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none" }}
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {"Usage allowances specific to your subscription"}
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0E6E6A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none" }}
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {"Additional users at ₹1,500 per user per month"}
              </li>
            </ul>
            <h3
              style={{
                margin: "28px 0 10px",
                fontSize: "17px",
                fontWeight: "700",
                color: "#171B4D",
              }}
            >
              {"Data retention"}
            </h3>
            <table
              style={{
                width: "100%",
                maxWidth: "520px",
                borderCollapse: "collapse",
                fontSize: "14px",
              }}
            >
              <thead>
                <tr>
                  <th
                    scope="col"
                    style={{
                      textAlign: "left",
                      padding: "10px 12px",
                      background: "#F7F8FC",
                      color: "#171B4D",
                    }}
                  >
                    {"Data type"}
                  </th>
                  <th
                    scope="col"
                    style={{
                      textAlign: "left",
                      padding: "10px 12px",
                      background: "#F7F8FC",
                      color: "#171B4D",
                    }}
                  >
                    {"Retention period"}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #EEF0F5" }}>
                    {"Proctoring video recordings"}
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #EEF0F5" }}>
                    {"3 months"}
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #EEF0F5" }}>
                    {"Candidate interview recordings"}
                  </td>
                  <td style={{ padding: "10px 12px", borderBottom: "1px solid #EEF0F5" }}>
                    {"6 months"}
                  </td>
                </tr>
              </tbody>
            </table>
            <p
              style={{ margin: "10px 0 0", fontSize: "13px", color: "#5C6178", maxWidth: "640px" }}
            >
              {
                "Recordings are kept as set out in our data retention policy. Candidate profiles, transcripts, reports and assessment results follow their own retention rules and aren't deleted on this schedule."
              }
            </p>
            <nav
              aria-label="Policies"
              style={{
                marginTop: "20px",
                display: "flex",
                gap: "8px 20px",
                flexWrap: "wrap",
                fontSize: "14px",
                fontWeight: "500",
              }}
            >
              <span>{"Terms and Conditions"}</span>
              <span>{"Privacy Policy"}</span>
              <span>{"Data Retention Policy"}</span>
              <span>{"Subscription and Cancellation Policy"}</span>
              <span>{"Refund Policy"}</span>
            </nav>
          </section>
          <section
            aria-labelledby="faqh"
            style={{
              background: "#FFFFFF",
              border: "1px solid #E5E8F0",
              borderRadius: "16px",
              padding: "32px",
            }}
          >
            <h2
              id="faqh"
              style={{ margin: "0 0 12px", fontSize: "24px", fontWeight: "700", color: "#171B4D" }}
            >
              {"Frequently asked questions"}
            </h2>
            {v.faqs.map((f: any, i_f: number) => (
              <Fragment key={i_f}>
                <details style={{ borderBottom: "1px solid #E5E8F0" }}>
                  <summary
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      padding: "16px 0",
                      minHeight: "24px",
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#171B4D",
                    }}
                  >
                    {f.q}
                    <svg
                      className="chev"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#454B63"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                      style={{ flex: "none", transition: "transform .2s" }}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <p
                    style={{
                      margin: "0 0 16px",
                      fontSize: "15px",
                      lineHeight: "1.6",
                      maxWidth: "720px",
                    }}
                  >
                    {f.a}
                  </p>
                  {f.pending && (
                    <>
                      <p
                        style={{
                          margin: "-8px 0 16px",
                          fontSize: "12px",
                          fontWeight: "600",
                          color: "#7A4B00",
                        }}
                      >
                        {"Placeholder: replace with the approved policy before launch"}
                      </p>
                    </>
                  )}
                </details>
              </Fragment>
            ))}
          </section>
        </div>
        <aside
          aria-labelledby="sumh"
          style={{
            flex: "1 1 360px",
            maxWidth: "440px",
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
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <h2
              id="sumh"
              style={{ margin: "0", fontSize: "18px", fontWeight: "700", color: "#171B4D" }}
            >
              {"Your plan"}
            </h2>
            <span
              style={{
                fontSize: "12px",
                fontWeight: "600",
                padding: "4px 10px",
                borderRadius: "999px",
                background: "#F4F3FF",
                color: "#5143DF",
              }}
            >
              {v.modelName}
            </span>
          </div>
          {v.monthlyEnabled && (
            <>
              <div
                role="group"
                aria-label="Billing frequency"
                style={{
                  marginTop: "16px",
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  padding: "4px",
                  background: "#F7F8FC",
                  border: "1px solid #E5E8F0",
                  borderRadius: "10px",
                  gap: "4px",
                }}
              >
                <button
                  type="button"
                  aria-pressed={v.billAnnualAria}
                  onClick={v.billAnnual}
                  style={css(v.segAnnual)}
                >
                  {"Annual"}
                </button>
                <button
                  type="button"
                  aria-pressed={v.billMonthlyAria}
                  onClick={v.billMonthly}
                  style={css(v.segMonthly)}
                >
                  {"Monthly"}
                </button>
              </div>
            </>
          )}
          <div style={{ marginTop: "20px" }}>
            <div
              className="num"
              aria-live="polite"
              style={{
                fontSize: "40px",
                fontWeight: "800",
                color: "#171B4D",
                letterSpacing: "-0.02em",
                lineHeight: "1.1",
              }}
            >
              {v.headlineText}
              <span style={{ fontSize: "16px", fontWeight: "500", color: "#454B63" }}>
                {" "}
                {v.headlineUnit}
              </span>
            </div>
            <div className="num" style={{ marginTop: "6px", fontSize: "14px" }}>
              {v.subHeadline}
            </div>
            <div className="num" style={{ marginTop: "4px", fontSize: "13px", color: "#5C6178" }}>
              {v.effLine}
            </div>
          </div>
          <dl
            className="num"
            style={{
              margin: "20px 0 0",
              padding: "16px 0 0",
              borderTop: "1px solid #E5E8F0",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              fontSize: "14px",
            }}
          >
            {v.lines.map((l: any, i_l: number) => (
              <Fragment key={i_l}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                  <dt style={{ margin: "0" }}>
                    {l.label}
                    <span style={{ display: "block", fontSize: "12px", color: "#5C6178" }}>
                      {l.sub}
                    </span>
                  </dt>
                  <dd
                    style={{
                      margin: "0",
                      fontWeight: "600",
                      color: "#171B4D",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {l.amount}
                  </dd>
                </div>
              </Fragment>
            ))}
          </dl>
          <dl
            className="num"
            style={{
              margin: "16px 0 0",
              padding: "16px 0 0",
              borderTop: "1px solid #E5E8F0",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              fontSize: "14px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <dt>{"Discounts"}</dt>
              <dd style={{ margin: "0", color: "#171B4D" }}>{v.discountText}</dd>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <dt style={{ fontWeight: "600", color: "#171B4D" }}>{"Annual recurring"}</dt>
              <dd style={{ margin: "0", fontWeight: "700", color: "#171B4D" }}>
                {v.recurringText}
              </dd>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <dt>{"One-time charges"}</dt>
              <dd style={{ margin: "0", color: "#171B4D" }}>{v.oneTimeText}</dd>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <dt style={{ fontWeight: "600", color: "#171B4D" }}>{"First-year total"}</dt>
              <dd style={{ margin: "0", fontWeight: "700", color: "#171B4D" }}>
                {v.firstYearText}
              </dd>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <dt>{"GST @ 18%"}</dt>
              <dd style={{ margin: "0", color: "#171B4D" }}>{v.gstText}</dd>
            </div>
          </dl>
          <div
            className="num"
            style={{
              marginTop: "16px",
              padding: "14px 16px",
              borderRadius: "12px",
              background: "#171B4D",
              color: "#FFFFFF",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: "14px", fontWeight: "600" }}>{"Amount payable today"}</span>
            <span style={{ fontSize: "20px", fontWeight: "800" }}>{v.payTodayText}</span>
          </div>
          <div
            className="num"
            style={{
              marginTop: "12px",
              fontSize: "13px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{"Renewal estimate (current rates)"}</span>
              <strong style={{ color: "#171B4D" }}>{v.renewalText}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{"Effective cost per planned hire"}</span>
              <strong style={{ color: "#171B4D" }}>{v.perHireText}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{"Commitment"}</span>
              <strong style={{ color: "#171B4D" }}>{v.commitText}</strong>
            </div>
          </div>
          {v.showSaveChip && (
            <>
              <div
                className="num"
                style={{
                  marginTop: "14px",
                  padding: "10px 12px",
                  borderRadius: "10px",
                  background: "#E6FAF9",
                  color: "#0B4F4C",
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                {v.saveChip}
              </div>
            </>
          )}
          <a
            href="/checkout"
            style={{
              marginTop: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "52px",
              borderRadius: "12px",
              background: "#6557F5",
              color: "#FFFFFF",
              fontSize: "16px",
              fontWeight: "700",
              textDecoration: "none",
            }}
          >
            {"Proceed to Purchase"}
          </a>
          <button
            type="button"
            style={{
              marginTop: "10px",
              width: "100%",
              minHeight: "48px",
              borderRadius: "12px",
              background: "#FFFFFF",
              border: "1px solid #C9CEDD",
              color: "#171B4D",
              fontSize: "15px",
              fontWeight: "600",
              fontFamily: "inherit",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
            }}
            onClick={v.download}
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
              <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16" />
            </svg>
            {"Download Estimate (PDF)"}
          </button>
          <div style={{ marginTop: "14px", textAlign: "center", fontSize: "14px" }}>
            <a href="/enterprise-enquiry" style={{ fontWeight: "600" }}>
              {"Talk to Our Team"}
            </a>
          </div>
          <p
            style={{
              margin: "14px 0 0",
              fontSize: "12px",
              lineHeight: "1.5",
              color: "#5C6178",
              textAlign: "center",
            }}
          >
            {
              "No sign-up needed to price your plan. Prices exclude GST unless shown. Estimates are valid for 30 days."
            }
          </p>
        </aside>
      </main>
    </div>
  );
}
