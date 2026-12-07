import { Phone, Mail, Clock, MapPin } from "lucide-react";

const CONTACT_INFO = [
  {
    key: "address",
    value: "Office G-28, Nayab Square, Saadat Town, Bedian Road, Lahore (54000)",
    href: undefined,
    icon: MapPin,
    color: "#E86E0A",
  },
  {
    key: "phone",
    value: "0315 4143012",
    href: "tel:+923154143012",
    icon: Phone,
    color: "#049fe7",
  },
  {
    key: "email",
    value: "Blackeyestechnology@gmail.com",
    href: "mailto:Blackeyestechnology@gmail.com",
    icon: Mail,
    color: "#1095C0",
  },
  {
    key: "hours",
    value: "Mon – Sat: 9:00 AM – 6:00 PM",
    href: undefined,
    icon: Clock,
    color: "#E86E0A",
  },
];

export default function ContactInfoStrip() {
  return (
    <div className="relative mx-auto w-full max-w-5xl rounded-tl-[36px] rounded-br-[36px] border border-[#061C3C]/15 bg-white">
      <span
        aria-hidden
        className="pointer-events-none absolute -left-px -top-px h-[36px] w-[36px] rounded-tl-[36px] border-l-2 border-t-2 border-[#E86E0A]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-px -right-px h-[36px] w-[36px] rounded-br-[36px] border-b-2 border-r-2 border-[#049fe7]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute right-5 top-0 h-[2px] w-8 bg-[#1095C0]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-5 h-[2px] w-8 bg-[#1095C0]"
      />

      <ul className="m-0 flex list-none flex-col divide-y divide-[#061C3C]/15 px-5 py-1 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:divide-x lg:divide-y-0 lg:px-8 lg:py-0">
        {CONTACT_INFO.map((item) => {
          const Icon = item.icon;
          const content = (
            <>
              <Icon
                className="size-4 shrink-0"
                style={{ color: item.color }}
                aria-hidden="true"
              />
              <span className="break-words">{item.value}</span>
            </>
          );

          return (
            <li
              key={item.key}
              className="flex w-full items-center gap-3 py-3.5 text-[12px] leading-[1.45] text-[#061C3C] lg:w-auto lg:flex-1 lg:justify-center lg:gap-2.5 lg:px-5 lg:py-4 lg:first:justify-start lg:first:pl-0 lg:last:justify-end lg:last:pr-0"
            >
              {item.href ? (
                <a
                  href={item.href}
                  className="flex w-full items-center gap-3 lg:w-auto lg:gap-2.5"
                >
                  {content}
                </a>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}