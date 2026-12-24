"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  FileText,
  Mail,
  MapPin,
  Send,
  TrendingUp,
  Upload,
  Users,
} from "lucide-react";
import careerJobsFallback from "../../../public/data/career-jobs.json";
import { COMPANY_INFO } from "@/data/company";
import { withBasePath } from "@/lib/basePath";
import { scrollToPageSection } from "@/lib/scrollToSection";

export interface CareerJob {
  id: string;
  title: string;
  location: string;
  employmentType: string;
  experience: string;
  description?: string;
}

const WHY_JOIN_ITEMS = [
  {
    title: "Career Growth",
    description:
      "Clear progression pathways as our consultancy expands across Gujarat and student finance verticals.",
    icon: TrendingUp,
  },
  {
    title: "Professional Learning",
    description:
      "Hands-on exposure to domestic and overseas education loan processes, lender norms, and documentation.",
    icon: BookOpen,
  },
  {
    title: "Supportive Team",
    description:
      "Work alongside approachable mentors and dedicated counsellors in a transparent, student-first environment.",
    icon: Users,
  },
  {
    title: "Performance-Based Incentives",
    description:
      "Structured recognition and performance-linked rewards aligned with quality service and consistency.",
    icon: Award,
  },
];

interface ApplicationFormState {
  fullName: string;
  email: string;
  mobileNumber: string;
  jobPosition: string;
  qualification: string;
  workExperience: string;
  coverMessage: string;
}

const INITIAL_APPLICATION: ApplicationFormState = {
  fullName: "",
  email: "",
  mobileNumber: "",
  jobPosition: "",
  qualification: "",
  workExperience: "",
  coverMessage: "",
};

type ApplicationErrors = Partial<
  Record<keyof ApplicationFormState | "resume", string>
>;

function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

export function CareerClientSection() {
  const [jobs, setJobs] = useState<CareerJob[]>(careerJobsFallback.jobs);

  // Application Form State
  const [formData, setFormData] = useState<ApplicationFormState>({
    ...INITIAL_APPLICATION,
    jobPosition: careerJobsFallback.jobs[0]?.title || "General Application",
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    status: "stored" | "emailed" | "fallback";
    applicationId?: string;
    applicantName: string;
    position: string;
    resumeName: string;
    errorDetail?: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    async function loadJobs() {
      try {
        const res = await fetch(withBasePath("/api/career/jobs"), {
          cache: "no-store",
        });
        const ct = res.headers.get("content-type") || "";
        if (res.ok && ct.includes("application/json")) {
          const data = (await res.json()) as { jobs?: CareerJob[] };
          if (active && Array.isArray(data.jobs)) {
            setJobs(data.jobs);
          }
        }
      } catch {
        // Static export uses careerJobsFallback cleanly
      }
    }
    loadJobs();
    return () => {
      active = false;
    };
  }, []);

  const handleApplyClick = (jobTitle: string) => {
    setSubmitResult(null);
    setFormData((prev) => ({ ...prev, jobPosition: jobTitle }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.jobPosition;
      return next;
    });
    const el = document.getElementById("career-apply-form");
    if (el) {
      const top = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - 96
      );
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const handleResumeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setErrors((prev) => {
      const next = { ...prev };
      delete next.resume;
      return next;
    });
    if (!file) {
      setResumeFile(null);
      return;
    }
    const isPdf =
      file.name.toLowerCase().endsWith(".pdf") &&
      (file.type === "application/pdf" || file.type === "");
    if (!isPdf) {
      setResumeFile(null);
      setErrors((prev) => ({
        ...prev,
        resume: "Please upload a valid PDF (.pdf) file.",
      }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setResumeFile(null);
      setErrors((prev) => ({
        ...prev,
        resume: "Resume PDF size must be 5 MB or less.",
      }));
      return;
    }
    setResumeFile(file);
  };

  const validateApplication = (): ApplicationErrors => {
    const errs: ApplicationErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      errs.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    const mobile = normalizeIndianMobile(formData.mobileNumber);
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      errs.mobileNumber =
        "Enter a valid 10-digit Indian mobile number starting with 6–9.";
    }
    if (!formData.jobPosition.trim()) {
      errs.jobPosition = "Please select a job position.";
    }
    if (!formData.qualification.trim()) {
      errs.qualification = "Please enter your highest qualification.";
    }
    if (!formData.workExperience.trim()) {
      errs.workExperience = "Please enter your work experience.";
    }
    if (!resumeFile) {
      errs.resume = "Please upload your resume in PDF format.";
    }
    return errs;
  };

  const handleSubmitApplication = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const validationErrors = validateApplication();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);

    try {
      const payload = new FormData();
      payload.append("fullName", formData.fullName.trim());
      payload.append("email", formData.email.trim());
      payload.append("mobileNumber", formData.mobileNumber.trim());
      payload.append("jobPosition", formData.jobPosition.trim());
      payload.append("qualification", formData.qualification.trim());
      payload.append("workExperience", formData.workExperience.trim());
      payload.append("coverMessage", formData.coverMessage.trim());
      if (resumeFile) {
        payload.append("resume", resumeFile);
      }

      const res = await fetch(withBasePath("/api/career/apply"), {
        method: "POST",
        body: payload,
      });

      const ct = res.headers.get("content-type") || "";
      if (ct.includes("application/json")) {
        const data = (await res.json()) as {
          ok?: boolean;
          applicationId?: string;
          error?: string;
        };
        if (res.ok && data.ok) {
          setSubmitResult({
            status: "stored",
            applicationId: data.applicationId,
            applicantName: formData.fullName.trim(),
            position: formData.jobPosition.trim(),
            resumeName: resumeFile?.name || "resume.pdf",
          });
          setFormData({
            ...INITIAL_APPLICATION,
            jobPosition: jobs[0]?.title || "General Application",
          });
          setResumeFile(null);
          return;
        }

        if (res.status === 400) {
          setErrors({ coverMessage: data.error || "Please verify your details." });
          return;
        }
      }

      // Static host fallback: submit application fields directly via Web3Forms
      const web3Key =
        process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() ||
        "8cc7892e-0c3d-4b3e-a7b9-6ddf647d19da";
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `Career Application (${formData.jobPosition.trim()}) — ${formData.fullName.trim()}`,
          from_name: formData.fullName.trim(),
          replyto: formData.email.trim(),
          "Full Name": formData.fullName.trim(),
          "Email Address": formData.email.trim(),
          "Mobile Number": formData.mobileNumber.trim(),
          "Job Position": formData.jobPosition.trim(),
          Qualification: formData.qualification.trim(),
          "Work Experience": formData.workExperience.trim(),
          "Resume PDF": resumeFile
            ? `${resumeFile.name} (${(resumeFile.size / 1024).toFixed(0)} KB)`
            : "Attached",
          ...(formData.coverMessage.trim()
            ? { "Cover Message": formData.coverMessage.trim() }
            : {}),
        }),
      });
      const w3Data = (await w3Res.json().catch(() => null)) as {
        success?: boolean;
      } | null;

      if (w3Res.ok && w3Data?.success) {
        setSubmitResult({
          status: "emailed",
          applicantName: formData.fullName.trim(),
          position: formData.jobPosition.trim(),
          resumeName: resumeFile?.name || "resume.pdf",
        });
        setFormData({
          ...INITIAL_APPLICATION,
          jobPosition: jobs[0]?.title || "General Application",
        });
        setResumeFile(null);
        return;
      }

      setSubmitResult({
        status: "fallback",
        applicantName: formData.fullName.trim(),
        position: formData.jobPosition.trim(),
        resumeName: resumeFile?.name || "resume.pdf",
        errorDetail:
          "Could not complete automated submission right now. Please send your PDF resume directly to our HR email below.",
      });
    } catch {
      setSubmitResult({
        status: "fallback",
        applicantName: formData.fullName.trim(),
        position: formData.jobPosition.trim(),
        resumeName: resumeFile?.name || "resume.pdf",
        errorDetail:
          "Could not reach the application storage API. Please email your PDF resume directly to our team below.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-white/85 backdrop-blur-md px-4 py-2.5 text-sm text-navy-primary placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
      hasError
        ? "border-red-500 focus:border-red-500 focus:ring-red-200"
        : "border-slate-300/90 focus:border-navy-primary focus:ring-navy-primary/15"
    }`;

  return (
    <div className="pt-26 sm:pt-28 bg-transparent">
      {/* 1. Hero Section */}
      <section className="bg-transparent text-navy-primary py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl space-y-6 rounded-3xl bg-white/70 backdrop-blur-xl border border-white/85 p-7 sm:p-10 shadow-[0_18px_48px_rgba(16,35,63,0.08)]"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              <span>Careers · Perfect EduLink Pvt. Ltd.</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-navy-primary">
              Build Your Career With{" "}
              <span className="text-[#9E7424]">Perfect EduLink</span>
            </h1>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              Join our team and help students achieve their dreams of higher
              education.
            </p>

            <div className="pt-1">
              <a
                href="#openings"
                onClick={(e) => scrollToPageSection(e, "openings")}
                className="inline-flex items-center gap-2.5 rounded-xl bg-navy-primary hover:bg-navy-dark text-white px-6 py-3.5 text-sm sm:text-base font-semibold shadow-[0_10px_28px_rgba(16,35,63,0.18)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span>Explore Opportunities</span>
                <ArrowDown
                  className="w-4 h-4 text-gold-light"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Why Join Us */}
      <section className="py-12 sm:py-16 bg-transparent border-t border-navy-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
              Why Join Us
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-primary">
              Grow With Purpose at Perfect EduLink
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_JOIN_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="rounded-2xl border border-white/80 bg-white/70 backdrop-blur-xl p-6 space-y-3 shadow-[0_12px_32px_rgba(16,35,63,0.06)] hover:border-gold/70 hover:bg-white/85 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-navy-primary flex items-center justify-center">
                    <Icon
                      className="w-6 h-6 text-gold-light"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-navy-primary">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Current Job Openings */}
      <section
        id="openings"
        className="scroll-mt-28 py-14 sm:py-20 bg-transparent border-t border-navy-primary/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
              <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Current Job Openings</span>
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-primary">
              Open Positions
            </h2>
          </div>

          {/* Job Opening Cards */}
          {jobs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-8 text-center text-sm text-ink-muted">
              No active vacancies listed right now. You may still submit a
              general application below.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="rounded-3xl border border-white/85 bg-white/75 backdrop-blur-xl p-6 sm:p-7 shadow-[0_14px_38px_rgba(16,35,63,0.07)] hover:border-gold/70 transition-all flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 border border-gold/45 px-3 py-0.5 text-[11px] font-semibold text-navy-primary">
                          {job.employmentType}
                        </span>
                        <h3 className="mt-2.5 font-heading text-xl font-bold text-navy-primary">
                          {job.title}
                        </h3>
                      </div>
                    </div>

                    {job.description && (
                      <p className="text-sm text-ink-muted leading-relaxed">
                        {job.description}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-3 text-xs font-medium text-navy-primary">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100/90 border border-slate-200/80 px-3 py-1.5">
                        <MapPin
                          className="w-3.5 h-3.5 text-[#9E7424]"
                          aria-hidden="true"
                        />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100/90 border border-slate-200/80 px-3 py-1.5">
                        <Clock
                          className="w-3.5 h-3.5 text-[#9E7424]"
                          aria-hidden="true"
                        />
                        {job.experience}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => handleApplyClick(job.title)}
                      className="inline-flex items-center gap-2 rounded-xl bg-navy-primary hover:bg-navy-dark text-white px-5 py-2.5 text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                    >
                      <span>Apply Now</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Career Application Form */}
      <section
        id="career-apply-form"
        className="scroll-mt-28 py-14 sm:py-20 bg-transparent border-t border-navy-primary/10"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
              Apply Online
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-primary">
              Submit Your Job Application
            </h2>
            <p className="text-sm sm:text-base text-ink-muted">
              Complete the form below and attach your updated resume in PDF
              format.
            </p>
          </div>

          <div className="rounded-3xl bg-white/75 backdrop-blur-xl border border-white/85 p-6 sm:p-10 shadow-[0_20px_55px_rgba(16,35,63,0.09)]">
            {submitResult ? (
              <div className="space-y-6 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 border-b border-slate-200/80">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 mx-auto sm:mx-0">
                    <CheckCircle2
                      className="w-6 h-6 text-emerald-700"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-navy-primary">
                      {submitResult.status === "stored" ||
                      submitResult.status === "emailed"
                        ? "Application Submitted Successfully"
                        : "Application Ready for Email Submission"}
                    </h3>
                    <p className="text-sm text-ink-muted mt-1">
                      {submitResult.status === "stored"
                        ? `Thank you, ${submitResult.applicantName}. Your application (${submitResult.applicationId}) for ${submitResult.position} and PDF resume (${submitResult.resumeName}) have been stored securely.`
                        : submitResult.status === "emailed"
                        ? `Thank you, ${submitResult.applicantName}. Your application for ${submitResult.position} (${submitResult.resumeName}) has been sent successfully via Web3Forms.`
                        : submitResult.errorDetail}
                    </p>
                  </div>
                </div>

                {submitResult.status === "fallback" && (
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`mailto:${COMPANY_INFO.contact.emailDisplay}?subject=${encodeURIComponent(
                        `Career Application: ${submitResult.position} — ${submitResult.applicantName}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-navy-primary hover:bg-navy-dark text-white px-5 py-3 text-sm font-semibold transition-colors"
                    >
                      <Mail
                        className="w-4 h-4 text-gold-light"
                        aria-hidden="true"
                      />
                      <span>
                        Email Resume ({COMPANY_INFO.contact.emailDisplay})
                      </span>
                    </a>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSubmitResult(null)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-primary hover:bg-slate-50 cursor-pointer"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitApplication}
                noValidate
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="career-fullName"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="career-fullName"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData((p) => ({ ...p, fullName: e.target.value }));
                        setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      className={inputClass(Boolean(errors.fullName))}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="career-email"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData((p) => ({ ...p, email: e.target.value }));
                        setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      className={inputClass(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="career-mobile"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="career-mobile"
                      type="tel"
                      placeholder="10-digit mobile number"
                      value={formData.mobileNumber}
                      onChange={(e) => {
                        setFormData((p) => ({
                          ...p,
                          mobileNumber: e.target.value,
                        }));
                        setErrors((p) => ({ ...p, mobileNumber: undefined }));
                      }}
                      className={inputClass(Boolean(errors.mobileNumber))}
                    />
                    {errors.mobileNumber && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.mobileNumber}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="career-position"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Job Position <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="career-position"
                      value={formData.jobPosition}
                      onChange={(e) => {
                        setFormData((p) => ({
                          ...p,
                          jobPosition: e.target.value,
                        }));
                        setErrors((p) => ({ ...p, jobPosition: undefined }));
                      }}
                      className={inputClass(Boolean(errors.jobPosition))}
                    >
                      <option value="">Select Job Position</option>
                      {jobs.map((job) => (
                        <option key={job.id} value={job.title}>
                          {job.title}
                        </option>
                      ))}
                      <option value="General Application">
                        General Application
                      </option>
                    </select>
                    {errors.jobPosition && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.jobPosition}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="career-qualification"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Qualification <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="career-qualification"
                      type="text"
                      placeholder="e.g., B.Com, BBA, MBA"
                      value={formData.qualification}
                      onChange={(e) => {
                        setFormData((p) => ({
                          ...p,
                          qualification: e.target.value,
                        }));
                        setErrors((p) => ({ ...p, qualification: undefined }));
                      }}
                      className={inputClass(Boolean(errors.qualification))}
                    />
                    {errors.qualification && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.qualification}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="career-experience"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Work Experience <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="career-experience"
                      type="text"
                      placeholder="e.g., Fresher or 2 Years in Loan Sales"
                      value={formData.workExperience}
                      onChange={(e) => {
                        setFormData((p) => ({
                          ...p,
                          workExperience: e.target.value,
                        }));
                        setErrors((p) => ({ ...p, workExperience: undefined }));
                      }}
                      className={inputClass(Boolean(errors.workExperience))}
                    />
                    {errors.workExperience && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.workExperience}
                      </p>
                    )}
                  </div>

                  {/* PDF Resume Upload */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="career-resume"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Resume Upload (PDF) <span className="text-red-600">*</span>
                    </label>
                    <label
                      htmlFor="career-resume"
                      className={`flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border border-dashed px-4 py-4 cursor-pointer transition-colors ${
                        errors.resume
                          ? "border-red-500 bg-red-50/40"
                          : "border-slate-300 bg-white/80 hover:border-gold"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-lg bg-navy-primary text-gold-light flex items-center justify-center shrink-0">
                          {resumeFile ? (
                            <FileText className="w-5 h-5" aria-hidden="true" />
                          ) : (
                            <Upload className="w-5 h-5" aria-hidden="true" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-navy-primary truncate">
                            {resumeFile
                              ? resumeFile.name
                              : "Choose PDF Resume (Max 5 MB)"}
                          </p>
                          <p className="text-xs text-ink-muted">
                            {resumeFile
                              ? `${(resumeFile.size / 1024).toFixed(0)} KB · PDF Document`
                              : "Only .pdf files are accepted"}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-lg bg-navy-primary/10 px-3 py-1.5 text-xs font-semibold text-navy-primary shrink-0">
                        Browse PDF
                      </span>
                      <input
                        id="career-resume"
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={handleResumeChange}
                        className="sr-only"
                      />
                    </label>
                    {errors.resume && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.resume}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="career-coverMessage"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Cover Message (Optional)
                    </label>
                    <textarea
                      id="career-coverMessage"
                      rows={3}
                      placeholder="Briefly share why you would like to join Perfect EduLink Pvt. Ltd...."
                      value={formData.coverMessage}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          coverMessage: e.target.value,
                        }))
                      }
                      className={inputClass(false)}
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-ink-muted">
                    Fields marked with <span className="text-red-600">*</span>{" "}
                    are required.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-primary hover:bg-navy-dark disabled:opacity-60 px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_10px_28px_rgba(16,35,63,0.18)] transition-colors cursor-pointer"
                  >
                    <Send
                      className="w-4 h-4 text-gold-light"
                      aria-hidden="true"
                    />
                    <span>
                      {submitting
                        ? "Submitting Application..."
                        : "Submit Application"}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
