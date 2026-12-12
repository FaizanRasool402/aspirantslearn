import { FaWhatsapp, FaBook, FaAtom, FaFlask, FaDna, FaLaptopCode, FaSquareRootAlt, FaMosque, FaQuran, FaFlag, FaFont, FaPenNib, FaMicroscope, FaCalculator, FaFileInvoiceDollar, FaChartLine, FaStore, FaGlobeAmericas, FaUniversity } from 'react-icons/fa';
import { FiSearch, FiDownload } from 'react-icons/fi';

// All icons come from react-icons. They get the "ico" class so they line up with text.
export const WhatsAppIcon = ({ size = 20 }) => <FaWhatsapp size={size} className="ico" aria-hidden="true" />;
export const SearchIcon = ({ size = 18 }) => <FiSearch size={size} className="ico" aria-hidden="true" />;
export const DownloadIcon = ({ size = 18 }) => <FiDownload size={size} className="ico" aria-hidden="true" />;

// Subject icon picked by subject name (the emoji saved in the database is no longer shown)
const SUBJECT_ICONS = {
  english: FaFont,
  urdu: FaPenNib,
  mathematics: FaSquareRootAlt,
  islamiat: FaMosque,
  'tarjuma-tul-quran': FaQuran,
  'pakistan studies': FaFlag,
  physics: FaAtom,
  chemistry: FaFlask,
  biology: FaDna,
  'computer science': FaLaptopCode,
  'general science': FaMicroscope,
  'general mathematics': FaCalculator,
  'business mathematics': FaCalculator,
  accounting: FaFileInvoiceDollar,
  economics: FaChartLine,
  'business statistics': FaChartLine,
  'principles of commerce': FaStore,
  'commercial geography': FaGlobeAmericas,
  banking: FaUniversity,
};
export const SubjectIcon = ({ name = '', size }) => {
  const Icon = SUBJECT_ICONS[name.trim().toLowerCase()] || FaBook;
  return <Icon size={size} className="ico" aria-hidden="true" />;
};
