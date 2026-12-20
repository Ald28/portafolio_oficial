import React from "react";

const ContactItem = ({ icon, title, content, href }) => {
  const body = <>{React.createElement(icon, { className: "text-blue-400", size: 20 })}<span className="min-w-0 break-words"><span className="block text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{title}</span><span className="mt-1 block text-sm font-medium text-slate-200">{content}</span></span></>;
  return href ? <a href={href} className="contact-item flex items-center gap-4 transition hover:translate-x-1">{body}</a> : <div className="contact-item flex items-center gap-4">{body}</div>;
};
export default ContactItem;
