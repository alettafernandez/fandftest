"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { ctaBg } from "@/lib/assets";
import { SectionHeadingSplitAnimation } from "@/components/ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation";
import { getStrapiMedia } from "@/lib/strapi";


export function ExploreCTA({ solidText, italicText, bg, video }) {
  const activeSolidText = solidText || ["READY TO", "EXPLORE"];
  const activeItalicText = italicText || "With Us";
  const activeBg = getStrapiMedia(bg?.url) || bg?.url || "/assets/images/common/footer/footer-cta-bg.jpg";
  const activeVideo = getStrapiMedia(video?.url) || video?.url || "/videos/contact-cta.mp4?v=1";

  const [loading, setLoading] = useState(false);

  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const recaptchaRef = useRef(null);
  const [widgetId, setWidgetId] = useState(null);

  useEffect(() => {
    let checkInterval;
    let isMounted = true;

    const renderRecaptcha = () => {
      if (window.grecaptcha && window.grecaptcha.render && recaptchaRef.current) {
        clearInterval(checkInterval);
        try {
          if (recaptchaRef.current.children.length === 0) {
            const id = window.grecaptcha.render(recaptchaRef.current, {
              sitekey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
              theme: "dark",
            });
            if (isMounted) setWidgetId(id);
          }
        } catch (e) {
          console.error("Error rendering recaptcha:", e);
        }
      }
    };

    if (window.grecaptcha && window.grecaptcha.render) {
      renderRecaptcha();
    } else {
      checkInterval = setInterval(renderRecaptcha, 500);
    }

    return () => {
      isMounted = false;
      clearInterval(checkInterval);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    const formData = new FormData(e.currentTarget);
    let recaptchaToken = formData.get("g-recaptcha-response");
    if (!recaptchaToken && widgetId !== null && window.grecaptcha) {
      recaptchaToken = window.grecaptcha.getResponse(widgetId);
    }

    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
    if (siteKey && !recaptchaToken) {
      setError("Please complete the reCAPTCHA checkbox.");
      setLoading(false);
      return;
    }

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      enquiryType: formData.get("enquiryType"),
      message: formData.get("message"),
      recaptchaToken: recaptchaToken,
      type: "contact",
    };

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || "Failed to send message.");
      }

      setSuccess("Enquiry sent successfully!");
      e.target.reset();
      if (window.grecaptcha) {
        if (widgetId !== null) {
          window.grecaptcha.reset(widgetId);
        } else {
          window.grecaptcha.reset();
        }
      }
    } catch (err) {
      setError(err.message || "Failed to submit the form.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="explore-cta">
        <img
          src={activeBg}
          alt="Woman with husky at golden hour"
          className="explore-cta__bg"
        />
        <div className="explore-cta__overlay" aria-hidden="true" />

        <div className="container-main explore-cta__inner">
          <SectionHeadingSplitAnimation
            solidText={activeSolidText}
            italicText={activeItalicText}
            align="left"
            light={true}
            breakItalic={true}
            className="explore-cta__heading"
          />
        </div>
      </section>

      <div className="explore-cta__card-slot">
        <motion.div
          className="explore-cta__card"
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="explore-cta__video-wrap">
            <video
              src={activeVideo}
              autoPlay
              muted
              loop
              playsInline
              poster="/videos/contact-cta-poster.jpg?v=1"
              className="explore-cta__video"
              aria-label="Flora & Fauna promotional video"
            />
          </div>
          <p className="explore-cta__card-label">Contact us now !</p>

          <form className="explore-cta__form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="explore-cta__input"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="explore-cta__input"
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Mobile No."
              className="explore-cta__input"
              required
            />
            <input
              type="text"
              name="enquiryType"
              placeholder="Type Of Enquiry"
              className="explore-cta__input"
              required
            />
            <textarea
              name="message"
              placeholder="Message"
              rows={3}
              className="explore-cta__textarea"
              required
            />

            {/* Google reCAPTCHA Checkbox */}
            <div className="explore-cta__recaptcha py-2 flex justify-center scale-90 origin-center">
              <div ref={recaptchaRef}></div>
            </div>

            {error && (
              <div className="w-full text-xs text-red-500 text-center font-semibold mb-2">
                {error}
              </div>
            )}

            {success && (
              <div className="w-full text-xs text-green-500 text-center font-semibold mb-2">
                {success}
              </div>
            )}

            <div className="explore-cta__submit-row">
              <button
                type="submit"
                disabled={loading}
                aria-label="Send message"
                className="explore-cta__submit disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="explore-cta__submit-circle" aria-hidden="true">
                  <span className="explore-cta__submit-icon explore-cta__submit-icon--out">
                    <ArrowUpRight
                      className="explore-cta__submit-arrow"
                      strokeWidth={2}
                    />
                  </span>
                  <span className="explore-cta__submit-icon explore-cta__submit-icon--in">
                    <ArrowUpRight
                      className="explore-cta__submit-arrow"
                      strokeWidth={2}
                    />
                  </span>
                </span>
                <span className="explore-cta__submit-label">
                  {loading ? "Sending..." : "Send Message"}
                </span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </>
  );
}
