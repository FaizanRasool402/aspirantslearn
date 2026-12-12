import { waLink } from '../config';
import { WhatsAppIcon } from './Icons';

export default function WhatsAppFloat() {
  return (
    <a className="wa-float" href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <WhatsAppIcon size={28} />
      <span>Need a tutor?</span>
    </a>
  );
}
