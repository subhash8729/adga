"use client";

import { useState } from "react";
import { AccessibleDialog } from "@/components/ui/AccessibleDialog";
import { BookDemoForm } from "@/components/forms/BookDemoForm";

export function CourseEnquiryButton({
  courseName,
  label = "Enquire Now",
  className = "inline-flex items-center justify-center rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-orange-600",
}: {
  courseName: string;
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {label}
      </button>
      <AccessibleDialog
        open={open}
        onClose={() => setOpen(false)}
        title={`Enquire about ${courseName}`}
        maxWidthClass="max-w-lg"
      >
        <p className="mb-4 text-sm text-gray-600">
          Submit your details to receive complete fee details, batch schedule,
          and scholarship options. No payment is required to enquire.
        </p>
        <BookDemoForm
          defaultCourse={courseName}
          formType="Course Enquiry"
          source={`course_enquiry_${courseName.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`}
          submitLabel="Submit Enquiry"
        />
      </AccessibleDialog>
    </>
  );
}
