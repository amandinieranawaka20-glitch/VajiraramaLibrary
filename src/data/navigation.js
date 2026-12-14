export const pageSections = {
  about: [
    { id: "history", label: "History" },
    { id: "purpose", label: "Purpose" },
  ],
  persons: [
    { id: "leadership", label: "Leadership" },
    { id: "committee", label: "Committee" },
  ],
  collection: [
    { id: "overview", label: "Overview" },
    { id: "subjects", label: "Subjects" },
    { id: "digitization", label: "Digitization" },
  ],
  services: [
    { id: "services", label: "Services" },
    { id: "request-support", label: "Request support" },
  ],
  download: [
    { id: "application-forms", label: "Application forms" },
    { id: "application-guidance", label: "Application guidance" },
  ],
  contact: [
    { id: "contact-details", label: "Contact details" },
    { id: "social", label: "Social media" },
  ],
};

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about", sections: pageSections.about },
  { label: "Persons", to: "/persons", sections: pageSections.persons },
  { label: "Collection", to: "/collection", sections: pageSections.collection },
  { label: "Services", to: "/services", sections: pageSections.services },
  { label: "Download", to: "/download", sections: pageSections.download },
  { label: "Publications", to: "/publications" },
  { label: "Contact Us", to: "/contact-us", sections: pageSections.contact },
];
