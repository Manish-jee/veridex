"use client";
import { useState, type FormEvent } from "react";
import { postJson } from "@/lib/client";
import { rules, validateNamed } from "@/lib/validate";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const ok = validateNamed(e.currentTarget, {
      firstName: rules.required("First name"), lastName: rules.required("Last name"),
      email: [rules.required("Business email"), rules.email()], phone: rules.phone(),
      company: rules.required("Company"), jobTitle: rules.required("Job title"),
      orgType: rules.required("Organization type"), interest: rules.required("Area of interest"),
      challenge: rules.max(4000),
    });
    if (!ok) { setError("Please fix the highlighted fields."); return; }
    setStatus("sending"); setError("");
    const res = await postJson("/api/contact", Object.fromEntries(new FormData(e.currentTarget)));
    if (res.ok) setStatus("done");
    else { setStatus("idle"); setError(res.error); }
  }

  if (status === "done") {
    return (
      <div className="form in d4" role="status" style={{display: 'flex', flexDirection: 'column', gap: 12, justifyContent: 'center', minHeight: 320}}>
        <h2 className="h-3" style={{fontSize: 28, letterSpacing: '-0.025em'}}>Thank you — <span className="gt">we've got your note.</span></h2>
        <p className="small">A VeriDex practitioner will read it and reply directly, usually within one business day.</p>
      </div>
    );
  }

  return (
    <form className="form in d4" onSubmit={onSubmit} noValidate style={{display: 'flex', flexDirection: 'column', gap: 24}}>
              <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
                <h2 className="h-3" style={{fontSize: 28, letterSpacing: '-0.025em'}}>Tell us about your <span className="gt">opportunity.</span></h2>
                <p className="small">Fields marked <span className="req">*</span> are required.</p>
              </div>
              <div className="g2" style={{display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '18px 20px'}}>
                <div className="fld"><label htmlFor="fn">First name <span className="req">*</span></label><input id="fn" name="firstName" className="inp" type="text" autoComplete="given-name" required /></div>
                <div className="fld"><label htmlFor="ln">Last name <span className="req">*</span></label><input id="ln" name="lastName" className="inp" type="text" autoComplete="family-name" required /></div>
                <div className="fld"><label htmlFor="em">Business email <span className="req">*</span></label><input id="em" name="email" className="inp" type="email" autoComplete="email" required /></div>
                <div className="fld"><label htmlFor="ph">Phone number</label><input id="ph" name="phone" className="inp" type="tel" autoComplete="tel" placeholder="+1" /></div>
                <div className="fld"><label htmlFor="co">Company <span className="req">*</span></label><input id="co" name="company" className="inp" type="text" autoComplete="organization" required /></div>
                <div className="fld"><label htmlFor="jt">Job title <span className="req">*</span></label><input id="jt" name="jobTitle" className="inp" type="text" autoComplete="organization-title" required /></div>
                <div className="fld"><label htmlFor="ot">Organization type <span className="req">*</span></label><select id="ot" name="orgType" className="inp" required><option value="">Select…</option><option>Insurance carrier</option><option>MGA / MGU</option><option>Broker or distribution organization</option><option>Underwriting organization</option><option>Insurance technology team</option><option>Other</option></select></div>
                <div className="fld"><label htmlFor="ai">Area of interest <span className="req">*</span></label><select id="ai" name="interest" className="inp" required><option value="">Select…</option><option>AI &amp; Intelligent Underwriting</option><option>Data Intelligence</option><option>Insurance Product Technology</option><option>Enterprise Security &amp; Governance</option><option>Digital Insurance Transformation</option><option>Cloud &amp; Application Modernization</option></select></div>
                <div className="fld"><label htmlFor="ps">Project stage</label><select id="ps" name="projectStage" className="inp"><option value="">Select…</option><option>Exploring options</option><option>Defining scope</option><option>Ready to start</option><option>Already underway</option></select></div>
                <div className="fld"><label htmlFor="tl">Expected timeline</label><select id="tl" name="timeline" className="inp"><option value="">Select…</option><option>Within 3 months</option><option>3–6 months</option><option>6–12 months</option><option>Not yet decided</option></select></div>
              </div>
              <div className="fld"><label htmlFor="ch">Project or business challenge</label><textarea id="ch" name="challenge" className="inp" rows={4} style={{resize: 'vertical'}} defaultValue={""} /></div>
              <div className="g2" style={{display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '18px 20px'}}>
                <div className="fld"><label htmlFor="cm">Preferred contact method</label><select id="cm" name="contactVia" className="inp"><option value="">Select…</option><option>Email</option><option>Phone</option></select></div>
                <div className="fld"><label htmlFor="hd">How did you hear about us?</label><select id="hd" name="heardFrom" className="inp"><option value="">Select…</option><option>Search</option><option>LinkedIn</option><option>Referral</option><option>Event</option><option>Other</option></select></div>
              </div>
              <div style={{display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16, paddingTop: 8}}>
                <p className="small" style={{maxWidth: '40ch'}}>By submitting, you agree to our <a href="#">Privacy Policy</a>.</p>
                <button type="submit" className="btn btn-g" style={{minWidth: 180}} disabled={status === "sending"}>{status === "sending" ? "Sending…" : <>Submit <span className="arr" aria-hidden="true">→</span></>}</button>
              </div>
              {error && <p role="alert" style={{margin: 0, color: "#B42318", fontWeight: 600}}>{error}</p>}
            </form>
  );
}
