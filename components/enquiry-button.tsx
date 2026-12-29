"use client";

import { useId, useRef } from "react";
import { Icon, type IconName } from "./icon";

type EnquiryType = "quotation" | "supplier" | "contact" | "sample";
const messages = {
  sample: { title: "Request a Sample", text: "Sample enquiries are being prepared. Availability, charges and delivery arrangements will be confirmed for each request once the enquiry channel is connected." },
  quotation: { title: "Request a Quote", text: "Quotation enquiries are being set up. The submission channel will be available once the company’s enquiry integration is connected." },
  supplier: { title: "Become a Supplier", text: "Supplier registration is being prepared. The interest form will be available once the company’s enquiry integration is connected." },
  contact: { title: "Contact Us", text: "Official contact channels are being verified. Contact options will appear here when they are ready for publication." },
};

export function EnquiryButton({ type = "quotation", className = "button button-gold", icon, children }: {
  type?: EnquiryType;
  className?: string;
  icon?: IconName;
  children?: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const message = messages[type];
  return (
    <>
      <button type="button" className={className} onClick={() => dialog.current?.showModal()}>
        {icon && <Icon name={icon} />}{children ?? message.title}
      </button>
      <dialog ref={dialog} aria-labelledby={titleId} className="enquiry-dialog" onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <div className="dialog-content">
          <h2 id={titleId}>{message.title}</h2>
          <p>{message.text}</p>
          <button type="button" className="button button-green" onClick={() => dialog.current?.close()}>Close</button>
        </div>
      </dialog>
    </>
  );
}
