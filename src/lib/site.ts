export const site = {
  name: "Bagay Hotel & Resort",
  shortName: "Bagay",
  tagline: "QR menu for elevated dining",
  phone: "+251911000000",
  whatsapp: "+251911000000",
  email: "hello@bagayhotel.com",
  address: "Bole Area, Addis Ababa, Ethiopia",
  hours: "Open daily, 7:00 AM - 11:00 PM"
};

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-ET", {
    style: "currency",
    currency: "ETB",
    maximumFractionDigits: 0
  }).format(price);
