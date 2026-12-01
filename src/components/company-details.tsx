import { ArrowUpRight, Building2, Mail, MapPin, Phone } from "lucide-react";
import { CopyCompanyId } from "@/components/copy-company-id";
import { company } from "@/lib/company";

export function CompanyProfile() {
  return (
    <section className="shell company-profile" id="company-profile" aria-labelledby="company-profile-title">
      <div className="company-profile-intro">
        <span className="icon-tile"><Building2 size={25} strokeWidth={1.7} aria-hidden="true" /></span>
        <p className="card-kicker">Corporate information</p>
        <h3 id="company-profile-title">Company profile</h3>
        <p className="company-legal-name">{company.legalName}</p>
        <p className="company-type">{company.type}</p>
        <a className="text-link" href={company.mcaUrl} target="_blank" rel="noopener noreferrer">
          MCA company lookup <ArrowUpRight size={17} aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
      <div className="company-profile-details">
        <dl className="company-facts">
          <div className="company-cin-row">
            <dt>Corporate Identification Number (CIN)</dt>
            <dd><span className="company-cin">{company.cin}</span><CopyCompanyId cin={company.cin} /></dd>
          </div>
          <div><dt>Company status</dt><dd><span className="company-status"><span aria-hidden="true" />{company.status}</span></dd></div>
          <div><dt>Reported incorporation</dt><dd aria-describedby="date-note">{company.incorporation.reported}</dd></div>
          <div><dt>Registrar of Companies</dt><dd>{company.roc}</dd></div>
          <div><dt>Director</dt><dd>{company.director}</dd></div>
          <div><dt>Authorized share capital</dt><dd>{company.authorizedCapital}</dd></div>
          <div><dt>Paid-up share capital</dt><dd>{company.paidUpCapital}</dd></div>
        </dl>
        <p className="company-registry-note" id="date-note">Some third-party listings show {company.incorporation.alternate}. Consult the MCA record to confirm the official date.</p>
      </div>
    </section>
  );
}

export function BusinessContacts() {
  return (
    <address className="contact-methods">
      <div className="contact-detail">
        <span className="icon-tile"><Mail size={21} strokeWidth={1.7} aria-hidden="true" /></span>
        <div><strong>Email</strong><a href={`mailto:${company.email}`}>{company.email}</a></div>
      </div>
      <div className="contact-detail">
        <span className="icon-tile"><Phone size={21} strokeWidth={1.7} aria-hidden="true" /></span>
        <div><strong>Phone</strong><a href={company.phone.href}>{company.phone.label}</a></div>
      </div>
      <div className="contact-detail contact-detail-office">
        <span className="icon-tile"><MapPin size={21} strokeWidth={1.7} aria-hidden="true" /></span>
        <div>
          <strong>Registered office</strong>
          <p>{company.office.street}, {company.office.city}<br />{company.office.state} {company.office.postalCode}, {company.office.country}</p>
          <a className="contact-maps" href={company.mapsUrl} target="_blank" rel="noopener noreferrer">View on map <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
        </div>
      </div>
    </address>
  );
}
