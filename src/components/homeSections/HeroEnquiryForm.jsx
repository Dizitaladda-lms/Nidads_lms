"use client";

import { useState } from "react";
import { courses } from "@/data/courses";
import Style from "./homeSection.module.css";

const BACKGROUND_OPTIONS = [
  "Student / Fresher",
  "Working Professional (IT)",
  "Working Professional (Non-IT)",
  "Business Owner / Freelancer",
  "Other",
];

export default function HeroEnquiryForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    course: courses[0]?.title || "Diploma in Data Science & AI",
    experience: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isBlocked, setIsBlocked] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "mobile") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setForm((prev) => ({ ...prev, mobile: digitsOnly }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const errs = {};

    if (!form.name.trim()) {
      errs.name = "Full name is required";
    } else if (form.name.trim().length < 2) {
      errs.name = "Name must be at least 2 characters";
    }

    if (!form.email.trim()) {
      errs.email = "Email address is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      errs.email = "Please enter a valid email";
    }

    if (!form.mobile.trim()) {
      errs.mobile = "Mobile number is required";
    } else if (!/^\d{10}$/.test(form.mobile.trim())) {
      errs.mobile = "Enter a valid 10-digit number";
    }

    if (!form.course) {
      errs.course = "Please select a course";
    }

    if (!form.experience) {
      errs.experience = "Please select your background";
    }

    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isBlocked || loading) return;
    setSubmitError("");

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          mobile: form.mobile.trim(),
          course: form.course,
          experience: form.experience,
          source: "Hero Section Form",
        }),
      });

      const payload = await response.json().catch(() => null);

      if (response.status === 429 || payload?.blocked) {
        setIsBlocked(true);
        throw new Error(
          payload?.error ||
            "Aapki IP address se maximum requests limit (3) exceed ho chuki hai. Is IP ko block kar diya gaya hai."
        );
      }

      if (!response.ok || !payload?.success) {
        throw new Error(payload?.error || "Unable to submit enquiry");
      }

      setSubmitted(true);
    } catch (error) {
      console.error("Hero form submission failed:", error);
      setSubmitError(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={Style.heroFormCard}>
      <div className={Style.heroFormHeader}>
        <span className={Style.limitedBadge}>LIMITED SEATS!</span>
        <h2 className={Style.heroFormTitle}>Speak To Our Counsellor</h2>
        <p className={Style.heroFormSubtitle}>
          Fill details to download curriculum &amp; speak to experts.
        </p>
        <div className={Style.liveIndicator}>
          <span className={Style.liveDot} />
          <span>14 Candidates Requested Call in Last 2 Hours</span>
        </div>
      </div>

      {submitted ? (
        <div className={Style.heroFormSuccess}>
          <div className={Style.heroSuccessIcon}>✓</div>
          <h3>Thank You, {form.name}!</h3>
          <p>
            Our career counsellor will reach out to you shortly on{" "}
            <strong>+91 {form.mobile}</strong>.
          </p>
          <button
            type="button"
            className={Style.heroResetBtn}
            onClick={() => {
              setSubmitted(false);
              setForm({
                name: "",
                email: "",
                mobile: "",
                course: courses[0]?.title || "Diploma in Data Science & AI",
                experience: "",
              });
            }}
          >
            Submit Another Enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={Style.heroForm} noValidate>
          {submitError && (
            <div className={Style.heroSubmitError}>⚠ {submitError}</div>
          )}

          {/* Full Name */}
          <div className={Style.heroField}>
            <label htmlFor="hero-name" className={Style.heroLabel}>
              Full Name <span className={Style.reqStar}>*</span>
            </label>
            <input
              id="hero-name"
              type="text"
              name="name"
              placeholder="e.g. Rahul Sharma"
              value={form.name}
              onChange={handleChange}
              disabled={loading || isBlocked}
              className={`${Style.heroInput} ${
                errors.name ? Style.heroInputError : ""
              }`}
            />
            {errors.name && (
              <span className={Style.heroErrorText}>{errors.name}</span>
            )}
          </div>

          {/* Email Address */}
          <div className={Style.heroField}>
            <label htmlFor="hero-email" className={Style.heroLabel}>
              Email Address <span className={Style.reqStar}>*</span>
            </label>
            <input
              id="hero-email"
              type="email"
              name="email"
              placeholder="e.g. rahul.sharma@gmail.com"
              value={form.email}
              onChange={handleChange}
              disabled={loading || isBlocked}
              className={`${Style.heroInput} ${
                errors.email ? Style.heroInputError : ""
              }`}
            />
            {errors.email && (
              <span className={Style.heroErrorText}>{errors.email}</span>
            )}
          </div>

          {/* WhatsApp Mobile Number */}
          <div className={Style.heroField}>
            <label htmlFor="hero-mobile" className={Style.heroLabel}>
              WhatsApp Mobile Number <span className={Style.reqStar}>*</span>
            </label>
            <div
              className={`${Style.heroPhoneGroup} ${
                errors.mobile ? Style.heroInputError : ""
              }`}
            >
              <span className={Style.heroCountryCode}>+91</span>
              <input
                id="hero-mobile"
                type="tel"
                name="mobile"
                inputMode="numeric"
                placeholder="10-digit phone number"
                value={form.mobile}
                onChange={handleChange}
                disabled={loading || isBlocked}
                className={Style.heroPhoneInput}
              />
            </div>
            {errors.mobile && (
              <span className={Style.heroErrorText}>{errors.mobile}</span>
            )}
          </div>

          {/* Select Course */}
          <div className={Style.heroField}>
            <label htmlFor="hero-course" className={Style.heroLabel}>
              Select Course <span className={Style.reqStar}>*</span>
            </label>
            <select
              id="hero-course"
              name="course"
              value={form.course}
              onChange={handleChange}
              disabled={loading || isBlocked}
              className={`${Style.heroSelect} ${
                errors.course ? Style.heroInputError : ""
              }`}
            >
              {courses.map((c) => (
                <option key={c.id} value={c.title}>
                  {c.title}
                </option>
              ))}
            </select>
            {errors.course && (
              <span className={Style.heroErrorText}>{errors.course}</span>
            )}
          </div>

          {/* Current Background */}
          <div className={Style.heroField}>
            <label htmlFor="hero-experience" className={Style.heroLabel}>
              Current Background <span className={Style.reqStar}>*</span>
            </label>
            <select
              id="hero-experience"
              name="experience"
              value={form.experience}
              onChange={handleChange}
              disabled={loading || isBlocked}
              className={`${Style.heroSelect} ${
                errors.experience ? Style.heroInputError : ""
              }`}
            >
              <option value="">Select your background</option>
              {BACKGROUND_OPTIONS.map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
            {errors.experience && (
              <span className={Style.heroErrorText}>{errors.experience}</span>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || isBlocked}
            className={Style.heroSubmitBtn}
          >
            {loading ? "Submitting..." : "Get Free Career Counselling →"}
          </button>
        </form>
      )}
    </div>
  );
}
