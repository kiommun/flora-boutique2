// Единое место для настройки контактов и логистики
export const siteConfig = {
  name: 'Флора',
  phone: '+7 (900) 000-00-00',
  links: {
    telegram: 'https://t.me/your_username',
    max: 'https://max.ru/your_username',
    whatsapp: 'https://wa.me/79000000000',
  },
  freeDeliveryFrom: 5000,
  deliveryPrice: 350,
  timeSlots: ['10:00–12:00', '12:00–14:00', '14:00–16:00', '16:00–18:00', '18:00–20:00'],
  adminPassword: (import.meta.env.VITE_ADMIN_PASSWORD as string) || 'admin123',
}
