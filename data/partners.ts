export interface PartnerBrand {
  id: string;
  name: string;
  style: "script" | "block" | "cursive" | "modern" | "heavy";
}

export const partnerBrands: PartnerBrand[] = [
  { id: "1", name: "Cheryl", style: "script" },
  { id: "2", name: "RETR STYLE", style: "block" },
  { id: "3", name: "Floral", style: "cursive" },
  { id: "4", name: "PINKVILLE", style: "modern" },
  { id: "5", name: "Intans", style: "heavy" },
];
