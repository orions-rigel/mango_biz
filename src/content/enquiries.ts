export type EnquirySegment = "Retail" | "Wholesale";
export type EnquiryStatus = "New" | "Quoted" | "Confirmed";

export const enquiryStatuses: EnquiryStatus[] = ["New", "Quoted", "Confirmed"];

export type Enquiry = {
  id: string;
  customer: string;
  city: string;
  phone?: string;
  notes: string;
  variety: string;
  quantityKg: number;
  segment: EnquirySegment;
  status: EnquiryStatus;
  /** Sample rows are labelled "Sample Submission #n"; real ones "Website Enquiry". */
  source: string;
};

export const orderCategories: { value: EnquirySegment; label: string }[] = [
  { value: "Retail", label: "Retail / Home Box (5–50 kg)" },
  { value: "Wholesale", label: "Wholesale / Supermarket (50 kg+)" },
];

export const quantityPresets = {
  estimator: [5, 10, 20, 50, 100],
  bulk: [5, 20, 100, 500, 1000],
};

export const sampleEnquiries: Enquiry[] = [
  {
    id: "sample-1",
    customer: "Ravi Kumar",
    city: "Tirupati",
    notes: "Four 5 kg family boxes for weekend home delivery",
    variety: "Banganapalli",
    quantityKg: 20,
    segment: "Retail",
    status: "New",
    source: "Sample Submission #1",
  },
  {
    id: "sample-2",
    customer: "Suresh Traders",
    city: "Bengaluru",
    notes: "Weekly wholesale crate dispatch (Banganapalli + Alphonso)",
    variety: "Mixed varieties",
    quantityKg: 500,
    segment: "Wholesale",
    status: "Quoted",
    source: "Sample Submission #2",
  },
  {
    id: "sample-3",
    customer: "Priya Sharma",
    city: "Chennai",
    notes: "Two 5 kg boxes for family gifting",
    variety: "Himayat",
    quantityKg: 10,
    segment: "Retail",
    status: "Confirmed",
    source: "Sample Submission #3",
  },
  {
    id: "sample-4",
    customer: "FreshMart Supermarket",
    city: "Hyderabad",
    notes: "Graded retail-ready store cartons for summer promotion",
    variety: "Banganapalli",
    quantityKg: 1000,
    segment: "Wholesale",
    status: "Quoted",
    source: "Sample Submission #4",
  },
];
