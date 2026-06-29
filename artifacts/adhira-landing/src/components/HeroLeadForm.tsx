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
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
  "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand",
  "Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur",
  "Meghalaya","Mizoram","Nagaland","Odisha","Punjab",
  "Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura",
  "Uttar Pradesh","Uttarakhand","West Bengal",
  "Delhi","Jammu & Kashmir","Ladakh","Puducherry","Chandigarh",
];

const majorCities = [
  "Ahmedabad","Bangalore","Bhubaneswar","Chennai","Coimbatore",
  "Delhi NCR","Guwahati","Hyderabad","Indore","Jaipur",
  "Kochi","Kolkata","Lucknow","Mumbai","Nagpur",
  "Noida","Pune","Surat","Vadodara","Visakhapatnam","Other",
];

export default function HeroLeadForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [step1Data, setStep1Data] = useState<Step1 | null>(null);

  const form1 = useForm<Step1>();
  const form2 = useForm<Step2>();

  const onStep1 = (data: Step1) => { setStep1Data(data); setStep(2); };
  const onStep2 = (data: Step2) => {
    console.log("Lead submitted:", { ...step1Data, ...data });
    setSubmitted(true);
  };

  const inputCls = "w-full bg-white/10 border border-white/20 text-white placeholder-white/30 text-sm px-3 py-2.5 focus:outline-none focus:border-[#FF5100] focus:bg-white/15 transition-all";
  const selectCls = "w-full bg-white/10 border border-white/20 text-white text-sm px-3 py-2.5 focus:outline-none focus:border-[#FF5100] transition-all appearance-none";
  const labelCls = "block text-[10px] font-semibold text-white/50 uppercase tracking-wider mb-1.5";
  const errCls = "text-red-400 text-xs mt-1";

  if (submitted) {
    return (
      <div className="bg-white/5 border border-white/10 p-8 text-center">
        <div className="w-14 h-14 bg-[#FF5100]/20 flex items-center justify-center mx-auto mb-4">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF5100" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="font-recoleta text-2xl text-white mb-2">Thank You!</h3>
        <p className="text-white/60 text-sm mb-4">
          Our Franchise Investment Team will reach out within 24 hours.
        </p>
        <div className="bg-white/5 p-4 text-left">
          <p className="text-xs text-white/40 font-medium mb-2">What happens next?</p>
          <ol className="text-xs text-white/60 space-y-1.5">
            <li className="flex gap-2"><span className="text-[#FF5100] font-bold">1.</span> Our team reviews your inquiry</li>
            <li className="flex gap-2"><span className="text-[#FF5100] font-bold">2.</span> We schedule your franchise presentation</li>
            <li className="flex gap-2"><span className="text-[#FF5100] font-bold">3.</span> You receive the investment deck</li>
            <li className="flex gap-2"><span className="text-[#FF5100] font-bold">4.</span> Consultation with a franchise advisor</li>
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/5 border border-white/10 backdrop-blur-sm">
      {/* Step bar */}
      <div className="bg-[#FF5100]/10 border-b border-white/10 px-5 py-3 flex items-center justify-between">
        <span className="text-white text-sm font-semibold">
          {step === 1 ? "Personal Information" : "Investment Details"}
        </span>
        <div className="flex items-center gap-2">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center gap-1">
              <div className={`w-6 h-6 flex items-center justify-center text-xs font-bold transition-all ${
                step >= s ? "bg-[#FF5100] text-white" : "border border-white/30 text-white/40"
              }`}>
                {step > s ? (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : s}
              </div>
              {s < 2 && <div className={`w-6 h-0.5 ${step > s ? "bg-[#FF5100]" : "bg-white/20"}`} />}
            </div>
          ))}
        </div>
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <form onSubmit={form1.handleSubmit(onStep1)} className="p-5 space-y-3.5">
          <div>
            <label className={labelCls}>Full Name <span className="text-[#FF5100]">*</span></label>
            <input className={inputCls} placeholder="Enter your full name"
              {...form1.register("fullName", { required: "Required" })} />
            {form1.formState.errors.fullName && <p className={errCls}>{form1.formState.errors.fullName.message}</p>}
          </div>

          <div>
            <label className={labelCls}>Mobile Number <span className="text-[#FF5100]">*</span></label>
            <input className={inputCls} placeholder="+91 XXXXX XXXXX" type="tel"
              {...form1.register("mobile", {
                required: "Required",
                pattern: { value: /^[6-9]\d{9}$/, message: "Enter a valid 10-digit Indian number" },
              })} />
            {form1.formState.errors.mobile && <p className={errCls}>{form1.formState.errors.mobile.message}</p>}
          </div>

          <div>
            <label className={labelCls}>Email Address <span className="text-[#FF5100]">*</span></label>
            <input className={inputCls} placeholder="you@example.com" type="email"
              {...form1.register("email", {
                required: "Required",
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" },
              })} />
            {form1.formState.errors.email && <p className={errCls}>{form1.formState.errors.email.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>City <span className="text-[#FF5100]">*</span></label>
              <div className="relative">
                <select className={selectCls} {...form1.register("city", { required: "Required" })}>
                  <option value="" className="bg-[#1E2339]">Select city</option>
                  {majorCities.map((c) => <option key={c} value={c} className="bg-[#1E2339]">{c}</option>)}
                </select>
                <svg className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-white/40" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
              </div>
              {form1.formState.errors.city && <p className={errCls}>{form1.formState.errors.city.message}</p>}
            </div>
            <div>
              <label className={labelCls}>State <span className="text-[#FF5100]">*</span></label>
              <div className="relative">
                <select className={selectCls} {...form1.register("state", { required: "Required" })}>
                  <option value="" className="bg-[#1E2339]">Select state</option>
                  {indianStates.map((s) => <option key={s} value={s} className="bg-[#1E2339]">{s}</option>)}
                </select>
                <svg className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-white/40" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
              </div>
              {form1.formState.errors.state && <p className={errCls}>{form1.formState.errors.state.message}</p>}
            </div>
          </div>

          <button type="submit" className="w-full bg-[#FF5100] text-white text-sm font-semibold py-3 flex items-center justify-center gap-2 hover:bg-[#e04800] transition-colors mt-2">
            Continue to Investment Details
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </button>

          <p className="text-center text-white/30 text-[10px] flex items-center justify-center gap-1 pt-1">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            Your information is secure and confidential
          </p>
        </form>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <form onSubmit={form2.handleSubmit(onStep2)} className="p-5 space-y-3.5">
          <button type="button" onClick={() => setStep(1)}
            className="flex items-center gap-1.5 text-white/40 text-xs hover:text-white/70 transition-colors mb-1">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
            Back
          </button>

          {[
            { label: "Planned Investment Range", name: "investmentRange" as const, options: ["₹60 Lakhs – ₹80 Lakhs","₹80 Lakhs – ₹1 Crore","₹1 Crore – ₹3 Crore"] },
            { label: "Investment Opportunity", name: "opportunity" as const, options: ["Flagship Café","Signature Café","Master Franchise","Need Guidance"] },
            { label: "When Are You Planning to Invest?", name: "timeline" as const, options: ["Immediately (Within 30 Days)","Within 1–3 Months","Within 3–6 Months","Just Exploring"] },
            { label: "What Best Describes You?", name: "profile" as const, options: ["Business Owner","Investor","Working Professional","First-Time Entrepreneur","HNI / Family Office"] },
            { label: "Do You Own or Manage a Business?", name: "businessOwner" as const, options: ["Yes","No"] },
            { label: "Preferred Time to Connect", name: "preferredTime" as const, options: ["10:00 AM – 1:00 PM","1:00 PM – 5:00 PM","5:00 PM – 8:00 PM"] },
            { label: "Preferred Mode of Communication", name: "preferredMode" as const, options: ["Phone Call","WhatsApp","Email"] },
          ].map((field) => (
            <div key={field.name}>
              <label className={labelCls}>{field.label} <span className="text-[#FF5100]">*</span></label>
              <div className="relative">
                <select className={selectCls} {...form2.register(field.name, { required: "Required" })}>
                  <option value="" className="bg-[#1E2339]">Select an option</option>
                  {field.options.map((o) => <option key={o} value={o} className="bg-[#1E2339]">{o}</option>)}
                </select>
                <svg className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-white/40" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
              </div>
              {form2.formState.errors[field.name] && <p className={errCls}>{form2.formState.errors[field.name]?.message}</p>}
            </div>
          ))}

          <button type="submit" className="w-full bg-[#FF5100] text-white text-sm font-semibold py-3 flex items-center justify-center gap-2 hover:bg-[#e04800] transition-colors mt-2">
            Schedule My Franchise Presentation
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </button>

          <p className="text-center text-white/30 text-[10px] flex items-center justify-center gap-1 pt-1">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            Your information is secure and confidential
          </p>
        </form>
      )}
    </div>
  );
}
