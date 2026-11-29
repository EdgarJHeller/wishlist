export const legal = {
    name: process.env.IMPRESSUM_NAME ?? "[Vorname Nachname]",
    street: process.env.IMPRESSUM_STREET ?? "[Straße Hausnummer]",
    city: process.env.IMPRESSUM_CITY ?? "[PLZ Ort]",
    email: process.env.IMPRESSUM_EMAIL ?? "[deine@email.de]",
};