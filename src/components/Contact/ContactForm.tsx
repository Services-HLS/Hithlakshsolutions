"use client";

import React from "react";
import Image from "next/image";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useForm } from "react-hook-form"; // ✅ Import useForm

const MySwal = withReactContent(Swal);
import contactImg from "/public/images/Contact_us.gif";

interface ContactFormData {
  name: string;
  email: string;
  number: string;
  subject: string;
  message: string;
}

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch("https://qa-api.nativebookings.com/api/auth/send", {
        method: "POST",
        mode: "cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      reset(); // Reset form on success
      MySwal.fire({
        title: "Success!",
        text: "Your message was sent successfully!",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      MySwal.fire({
        title: "Error!",
        text: "Failed to send message",
        icon: "error",
      });
    }
  };

  return (
    <div className="contact-area ptb-80">
      <div className="container">
        <div className="section-title">
          <h2>Get In Touch With Us</h2>
          <div className="bar"></div>
          <p>To discuss how Hithlaksh Solutions can transform your business.</p>
        </div>

        <div className="row align-items-center">
          <div className="col-lg-6 col-md-12">
            <Image src={contactImg} alt="Contact Us" width={685} height={494} priority />
          </div>

          <div className="col-lg-6 col-md-12">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="row">
                <div className="col-lg-12 col-md-12">
                  <div className="form-group">
                    <input
                      type="text"
                      placeholder="Your Name"
                      className={`form-control ${errors.name ? "is-invalid" : ""}`}
                      {...register("name", { required: "Name is required" })}
                    />
                    {errors.name && (
                      <div className="invalid-feedback">{errors.name.message}</div>
                    )}
                  </div>
                </div>

                <div className="col-lg-12 col-md-12">
                  <div className="form-group">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className={`form-control ${errors.email ? "is-invalid" : ""}`}
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address",
                        },
                      })}
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email.message}</div>
                    )}
                  </div>
                </div>

                <div className="col-lg-6 col-md-6">
                  <div className="form-group">
                    <input
                      type="tel"
                      placeholder="Your phone number"
                      className={`form-control ${errors.number ? "is-invalid" : ""}`}
                      maxLength={10}
                      {...register("number", {
                        required: "Phone number is required",
                        pattern: {
                          value: /^[0-9]{10}$/,
                          message: "Phone number must be 10 digits",
                        },
                      })}
                      onChange={(e) => {
                        e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
                      }}
                    />
                    {errors.number && (
                      <div className="invalid-feedback">{errors.number.message}</div>
                    )}
                  </div>
                </div>

                <div className="col-lg-6 col-md-6">
                  <div className="form-group">
                    <input
                      type="text"
                      placeholder="Your Subject"
                      className={`form-control ${errors.subject ? "is-invalid" : ""}`}
                      {...register("subject", { required: "Subject is required" })}
                    />
                    {errors.subject && (
                      <div className="invalid-feedback">{errors.subject.message}</div>
                    )}
                  </div>
                </div>

                <div className="col-lg-12 col-md-12">
                  <div className="form-group">
                    <textarea
                      placeholder="Write your message..."
                      className={`form-control ${errors.message ? "is-invalid" : ""}`}
                      rows={5}
                      {...register("message", { required: "Message is required" })}
                    />
                    {errors.message && (
                      <div className="invalid-feedback">{errors.message.message}</div>
                    )}
                  </div>
                </div>

                <div className="col-lg-12 col-sm-12">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}