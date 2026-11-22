import { BriefcaseBusiness, Building2, GraduationCap, Handshake, HeartHandshake, Stethoscope } from 'lucide-react';

export const mediationAreas = [
  { slug: 'szkolne', title: 'Mediacje szkolne', icon: GraduationCap, description: 'Konflikty w społeczności szkolnej, np. między rodzicami a szkołą lub między uczniami. Udział osoby małoletniej wymaga ustalenia zasad z jej opiekunami.' },
  { slug: 'cywilne', title: 'Mediacje cywilne', icon: Handshake, description: 'Spory sąsiedzkie, o zapłatę lub o wykonanie umowy. Rozmowa pomaga ustalić, które kwestie strony mogą rozwiązać wspólnie.' },
  { slug: 'rodzinne', title: 'Mediacje rodzinne', icon: HeartHandshake, description: 'Spory i trudne ustalenia w rodzinie, w tym dotyczące opieki nad dziećmi lub podziału obowiązków. Przed spotkaniem ustalamy, czy mediacja jest odpowiednią formą rozmowy.' },
  { slug: 'gospodarcze', title: 'Mediacje gospodarcze', icon: Building2, description: 'Spory między firmami, np. o rozliczenia, wykonanie umowy lub warunki dalszej współpracy.' },
  { slug: 'medyczne', title: 'Mediacje medyczne', icon: Stethoscope, description: 'Spory między pacjentem a placówką lub personelem, np. dotyczące komunikacji albo organizacji opieki. Mediacja nie zastępuje oceny medycznej.' },
  { slug: 'pracownicze', title: 'Mediacje pracownicze', icon: BriefcaseBusiness, description: 'Konflikty między współpracownikami lub między pracownikiem a pracodawcą, np. dotyczące współpracy i warunków pracy.' },
];

export const mediationSteps = [
  { title: 'Kontakt i zgoda stron', description: 'Ustalamy, czy wszystkie strony chcą rozmawiać. Przed rozpoczęciem uzgadniamy koszt, termin i formę spotkania.' },
  { title: 'Rozmowa', description: 'Każda strona przedstawia swoją perspektywę. Pomagam prowadzić rozmowę, pozostając bezstronna.' },
  { title: 'Zakończenie', description: 'Strony mogą spisać wspólne ustalenia albo zakończyć mediację bez ugody.' },
];

export const firstContactNote = 'W pierwszej wiadomości krótko opisz temat sporu. Nie dołączaj dokumentacji medycznej ani innych danych wrażliwych.';
export const mediationFormats = 'Mediacje prowadzę stacjonarnie lub online. Formę i termin spotkania uzgadniam ze stronami przed rozpoczęciem mediacji.';
