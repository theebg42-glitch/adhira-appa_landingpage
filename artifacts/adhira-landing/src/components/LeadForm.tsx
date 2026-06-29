import { useState } from "react";
import { useForm } from "react-hook-form";

type Step1 = {
  fullName: string;
  mobile: string;
  email: string;
  city: string;
  state: string;
};

type Step2 = {
  investmentRange: string;
  opportunity: string;
  timeline: string;
  profile: string;
  businessOwner: string;
  preferredTime: string;
  preferredMode: string;
};

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu & Kashmir", "Ladakh", "Puducherry", "Chandigarh",
];

const majorCities = [
  "Ahmedabad", "Bangalore", "Bhubaneswar", "Chennai", "Coimbatore",
  "Delhi NCR", "Guwahati", "Hyderabad", "Indore", "Jaipur",
  "Kochi", "Kolkata", "Lucknow", "Mumbai", "Nagpur",
  "Noida", "Pune", "Surat", "Vadodara", "Visakhapatnam",
  "Other",
];

export default function LeadForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [step1Data, setStep1Data] = useState<Step1 | null>(null);

  const form1 = useForm<Step1>();
  const form2 = useForm<Step2>();

  const onStep1 = (data: Step1) => {
    setStep1Data(data);
    setStep(2);
  };

  const onStep2 = (data: Step2) => {
    // In a real implementation, submit to backend/CRM
    console.log("Lead submitted:", { ...step1Data, ...data });
    setSubmitted(true);
  };

  return (
    <section id="lead-form" className="bg-[#FFEEE6] py-14 md:py-24 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="reveal text-center mb-6">
          <span className="text-[#FF5100] text-xs font-semibold tracking-widest uppercase">Get Started</span>
        </div>
        <div className="reveal text-center mb-4">
          <h2 className="font-recoleta text-3xl sm:text-4xl md:text-5xl text-[#1E2339] leading-tight">
            Schedule Your Franchise Presentation
          </h2>
        </div>
        <div className="reveal text-center mb-12">
          <p className="text-[#1E2339]/60 text-base">
            Fill in your details and our franchise team will reach out to guide you through the entire process.
          </p>
        </div>

        {!submitted ? (
          <div className="reveal bg-white shadow-xl">
            {/* Step indicator */}
            <div className="bg-[#1E2339] px-8 py-5">
              <div className="flex items-center gap-0">
                {[1, 2].map((s) => (
                  <div key={s} className="flex items-center flex-1 last:flex-none">
                    <div className={`w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all ${
                      step >= s ? "bg-[#FF5100] text-white" : "border border-white/30 text-white/40"
                    }`}>
                      {step > s ? (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : s}
                    </div>
                    {s < 2 && (
                      <div className={`flex-1 h-0.5 mx-2 transition-all ${step > s ? "bg-[#FF5100]" : "bg-white/20"}`} />
                    )}
                    {s === 1 && (
                      <span className="text-xs text-white/50 ml-1 hidden sm:block">Personal Info</span>
                    )}
                    {s === 2 && (
                      <span className="text-xs text-white/50 ml-1 hidden sm:block">Investment Details</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step 1 */}
            {step === 1 && (
              <form onSubmit={form1.handleSubmit(onStep1)} className="p-5 sm:p-8 space-y-5">
                <h3 className="font-recoleta text-2xl text-[#1E2339] mb-6">Personal Information</h3>

                <div>
                  <label className="block text-xs font-semibold text-[#1E2339] uppercase tracking-wider mb-2">
                    Full Name <span className="text-[#FF5100]">*</span>
                  </label>
                  <input
                    className="form-input"
                    placeholder="Enter your full name"
                    {...form1.register("fullName", { required: "Full name is required" })}
                  />
                  {form1.formState.errors.fullName && (
                    <p className="text-red-500 text-xs mt-1">{form1.formState.errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1E2339] uppercase tracking-wider mb-2">
                    Mobile Number <span className="text-[#FF5100]">*</span>
                  </label>
                  <input
                    className="form-input"
                    placeholder="+91 XXXXX XXXXX"
                    type="tel"
                    {...form1.register("mobile", {
                      required: "Mobile number is required",
                      pattern: { value: /^[6-9]\d{9}$/, message: "Enter a valid 10-digit Indian mobile number" },
                    })}
                  />
                  {form1.formState.errors.mobile && (
                    <p className="text-red-500 text-xs mt-1">{form1.formState.errors.mobile.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1E2339] uppercase tracking-wider mb-2">
                    Email Address <span className="text-[#FF5100]">*</span>
                  </label>
                  <input
                    className="form-input"
                    placeholder="you@example.com"
                    type="email"
                    {...form1.register("email", {
                      required: "Email is required",
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
                    })}
                  />
                  {form1.formState.errors.email && (
                    <p className="text-red-500 text-xs mt-1">{form1.formState.errors.email.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1E2339] uppercase tracking-wider mb-2">
                      City <span className="text-[#FF5100]">*</span>
                    </label>
                    <select
                      className="form-select"
                      {...form1.register("city", { required: "Please select a city" })}
                    >
                      <option value="">Select city</option>
                      {majorCities.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    {form1.formState.errors.city && (
                      <p className="text-red-500 text-xs mt-1">{form1.formState.errors.city.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1E2339] uppercase tracking-wider mb-2">
                      State <span className="text-[#FF5100]">*</span>
                    </label>
                    <select
                      className="form-select"
                      {...form1.register("state", { required: "Please select a state" })}
                    >
                      <option value="">Select state</option>
                      {indianStates.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {form1.formState.errors.state && (
                      <p className="text-red-500 text-xs mt-1">{form1.formState.errors.state.message}</p>
                    )}
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full justify-center mt-6 py-4 text-base">
                  Continue to Investment Details
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </form>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <form onSubmit={form2.handleSubmit(onStep2)} className="p-5 sm:p-8 space-y-5">
                <div className="flex items-center gap-3 mb-6">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-8 h-8 border border-[#1E2339]/20 flex items-center justify-center hover:border-[#FF5100] hover:text-[#FF5100] transition-all"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <h3 className="font-recoleta text-2xl text-[#1E2339]">Investment Details</h3>
                </div>

                {[
                  {
                    label: "Planned Investment Range",
                    name: "investmentRange" as const,
                    options: [
                      "₹60 Lakhs – ₹80 Lakhs",
                      "₹80 Lakhs – ₹1 Crore",
                      "₹1 Crore – ₹3 Crore",
                    ],
                  },
                  {
                    label: "Investment Opportunity of Interest",
                    name: "opportunity" as const,
                    options: ["Flagship Café", "Signature Café", "Master Franchise", "Need Guidance"],
                  },
                  {
                    label: "When Are You Planning to Invest?",
                    name: "timeline" as const,
                    options: [
                      "Immediately (Within 30 Days)",
                      "Within 1–3 Months",
                      "Within 3–6 Months",
                      "Just Exploring",
                    ],
                  },
                  {
                    label: "What Best Describes You?",
                    name: "profile" as const,
                    options: [
                      "Business Owner",
                      "Investor",
                      "Working Professional",
                      "First-Time Entrepreneur",
                      "HNI / Family Office",
                    ],
                  },
                  {
                    label: "Do You Currently Own or Manage a Business?",
                    name: "businessOwner" as const,
                    options: ["Yes", "No"],
                  },
                  {
                    label: "Preferred Time to Connect",
                    name: "preferredTime" as const,
                    options: ["10:00 AM – 1:00 PM", "1:00 PM – 5:00 PM", "5:00 PM – 8:00 PM"],
                  },
                  {
                    label: "Preferred Mode of Communication",
                    name: "preferredMode" as const,
                    options: ["Phone Call", "WhatsApp", "Email"],
                  },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-xs font-semibold text-[#1E2339] uppercase tracking-wider mb-2">
                      {field.label} <span className="text-[#FF5100]">*</span>
                    </label>
                    <select
                      className="form-select"
                      {...form2.register(field.name, { required: "This field is required" })}
                    >
                      <option value="">Select an option</option>
                      {field.options.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                    {form2.formState.errors[field.name] && (
                      <p className="text-red-500 text-xs mt-1">{form2.formState.errors[field.name]?.message}</p>
                    )}
                  </div>
                ))}

                <button type="submit" className="btn-primary w-full justify-center mt-6 py-4 text-base">
                  Schedule My Franchise Presentation
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>

                <div className="flex items-center justify-center gap-2 text-[#1E2339]/40 text-xs pt-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Your information is secure and will only be used by our Franchise Investment Team.
                </div>
              </form>
            )}
          </div>
        ) : (
          /* Success state */
          <div className="reveal bg-white shadow-xl p-12 text-center">
            <div className="w-20 h-20 bg-[#FF5100]/10 flex items-center justify-center mx-auto mb-6">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#FF5100" strokeWidth="2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3 className="font-recoleta text-3xl text-[#1E2339] mb-4">Thank You!</h3>
            <p className="text-[#1E2339]/60 text-lg mb-2">
              Your request has been received successfully.
            </p>
            <p className="text-[#1E2339]/50 text-base mb-8">
              Our Franchise Investment Team will reach out to you within 24 hours to schedule your consultation.
            </p>
            <div className="bg-[#FFEEE6] p-6 text-left max-w-xs mx-auto">
              <p className="text-sm text-[#1E2339]/60 font-medium mb-1">What happens next?</p>
              <ol className="text-sm text-[#1E2339]/70 space-y-2">
                <li className="flex gap-2"><span className="text-[#FF5100] font-bold">1.</span> Our team reviews your inquiry</li>
                <li className="flex gap-2"><span className="text-[#FF5100] font-bold">2.</span> We schedule your franchise presentation</li>
                <li className="flex gap-2"><span className="text-[#FF5100] font-bold">3.</span> You receive the investment deck</li>
                <li className="flex gap-2"><span className="text-[#FF5100] font-bold">4.</span> Consultation with a franchise advisor</li>
              </ol>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
