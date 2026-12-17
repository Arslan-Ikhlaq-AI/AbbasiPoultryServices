/**
 * The website's business details and words. Change them here.
 *
 * Anything marked `sample: true` is made up. It shows while you build the
 * website (APP_ENV=local) and is left out on the live site. When you have the
 * real detail, replace it and set `sample: false`.
 */

export type Sampled = { sample: boolean };

export const business = {
    name: 'Abbasi Poultry Services',
    /** The words beside the bird in the logo. */
    logo: { name: 'Abbasi', line: 'Poultry Services' },
    from: 'Rawalpindi',
    to: 'Bagh',

    /** Digits only with country code, for example 923001234567. While empty, WhatsApp asks who to send to. */
    whatsapp: '923412203303',

    /** The number above, as people read it. */
    whatsappDisplay: '0341 2203303',

    /** For calls. */
    phone: { value: '0348 0567527', sample: false },
    email: { value: 'abbasipoultryservices@gmail.com', sample: false },
    address: {
        value: 'Chamber Hotel, near Mang Bajri Mahajar Camp, Bagh, Azad Kashmir',
        sample: false,
    },
    hours: { value: 'Every day, 7 am to 9 pm', sample: true },
};

export const whatsappUrl = (text?: string, number = business.whatsapp) =>
    `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const mapUrl = (address: string) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export type BirdKind = 'broiler' | 'breeder' | 'layer';

export const birds: {
    kind: BirdKind;
    name: string;
    line: string;
    text: string;
    unit: string;
    example: string;
    goodFor: string;
    /** How the day's rate is given. */
    rate: string;
}[] = [
    {
        kind: 'broiler',
        name: 'Broiler',
        line: 'Raised for meat',
        text: 'Tender, quick to cook, and what most shops and kitchens order every day.',
        unit: 'By the kg or maund',
        example: 'ORDER BROILER 5 MAUND',
        goodFor: 'Karahi, tikka, roast and everyday cooking',
        rate: 'Per maund (40 kg)',
    },
    {
        kind: 'breeder',
        name: 'Breeder',
        line: 'Larger, mature birds',
        text: 'From breeding flocks, with firmer meat that holds up to slow cooking.',
        unit: 'By the kg',
        example: 'ORDER BREEDER 50 KG',
        goodFor: 'Slow cooking, and dishes for many people',
        rate: 'Per kg',
    },
    {
        kind: 'layer',
        name: 'Layer',
        line: 'Egg-laying hens',
        text: 'Leaner birds with a fuller flavour, counted one by one and not weighed.',
        unit: 'By the bird',
        example: 'ORDER LAYER 30',
        goodFor: 'Yakhni, soups and rich curries',
        rate: 'Per bird',
    },
];

/** What a wholesale customer gets. It follows how the office works, so change both together. */
export const services: {
    kind: 'delivery' | 'rate' | 'fair' | 'warehouse' | 'bulk' | 'account';
    title: string;
    text: string;
}[] = [
    {
        kind: 'delivery',
        title: 'Daily delivery',
        text: 'Every order is given to one of our own drivers, with a vehicle for the day. Order for today, for tomorrow or for a day you choose.',
    },
    {
        kind: 'rate',
        title: 'A clear daily rate',
        text: 'Poultry rates move every day. Each morning we compare what farms and vendors are asking, then set the day’s rate for each kind of bird.',
    },
    {
        kind: 'fair',
        title: 'Pay for what arrives',
        text: 'Your bill is for the amount we deliver, not the amount you ordered. If less reaches you, you pay for less.',
    },
    {
        kind: 'warehouse',
        title: 'Stock in our warehouse',
        text: 'We keep birds in a warehouse of our own. When farms are short or the day is busy, there is stock to send you.',
    },
    {
        kind: 'bulk',
        title: 'Ramadan and bulk orders',
        text: 'For Ramadan, events and other busy days we buy ahead and hold your stock. Tell us early what you expect to need.',
    },
    {
        kind: 'account',
        title: 'An account in your name',
        text: 'Every order, delivery and payment is recorded against your name, so you can ask at any time what is due.',
    },
];

export const payments = [
    'Cash',
    'Bank transfer',
    'JazzCash',
    'Easypaisa',
    'Cheque',
];

/** The short facts under the sentence about the business, on the home and about pages. */
export const facts: {
    kind: 'rate' | 'delivery' | 'warehouse' | 'payment';
    title: string;
    text: string;
    more: string;
}[] = [
    {
        kind: 'rate',
        title: 'Daily rate',
        text: 'One rate for each kind of bird, set fresh every day.',
        more: 'We compare farms and vendors first. Ask us for today’s rate on WhatsApp.',
    },
    {
        kind: 'delivery',
        title: 'Delivery',
        text: 'Every day. Order for today, or for tomorrow.',
        more: 'Each order goes to one of our own drivers, who brings it to your door.',
    },
    {
        kind: 'warehouse',
        title: 'Warehouse',
        text: 'Our own, with stock held for Ramadan and busy days.',
        more: 'Tell us early what you expect to need, and we buy ahead for you.',
    },
    {
        kind: 'payment',
        title: 'Ways to pay',
        text: `${payments.join(', ')}.`,
        more: 'Pay on delivery, and ask at any time what is due on your account.',
    },
];

export type Shop = {
    /** The end of the shop's own address on the website. Add a new one to routes/web.php as well. */
    slug: string;
    /** The second part is set in slanted gold. */
    name: [string, string];
    area: string;
    address: string;
    /** How to find it, as one sentence. */
    directions: string;
    /** Digits only with country code, and the same number as people read it. */
    whatsapp: string;
    phone: string;
    /** A photo of the shop, for example '/images/shops/mallot.webp'. While empty, a photo of chicken shows. */
    photo: string | null;
    /** For example '8 am to 9 pm'. While empty, the page asks people to check on WhatsApp. */
    hours: string | null;
};

export const shops: Shop[] = [
    {
        slug: 'abbasi-chicken-shop',
        name: ['Abbasi Chicken Shop', 'and Wholesale Dealer'],
        area: 'Mallot, Bagh',
        address:
            'Jamia Masjid, Near Police Station, Mallot, Bagh, Azad Kashmir',
        directions:
            'You will find us at Jamia Masjid, near the police station in Mallot.',
        whatsapp: business.whatsapp,
        phone: business.whatsappDisplay,
        photo: null,
        hours: null,
    },
];

/**
 * What is sold over the counter. Photos are free for commercial use: whole from
 * Unsplash (oqZ7gu3ytDg); the others from Pexels (8251004, 6107729, 7140316,
 * 8862753, and 6107731 for slate.webp).
 */
export const cuts = [
    {
        name: 'Whole chicken',
        text: 'A full bird, for curry, karahi or the oven.',
        image: '/images/cuts/whole.webp',
    },
    {
        name: 'Boneless',
        text: 'Soft pieces with no bone, for tikka, handi and rolls.',
        image: '/images/cuts/boneless.webp',
    },
    {
        name: 'Breast',
        text: 'Lean and tender, for grilling, strips and kababs.',
        image: '/images/cuts/breast.webp',
    },
    {
        name: 'Leg pieces',
        text: 'Juicy meat on the bone, for roasting and frying.',
        image: '/images/cuts/legs.webp',
    },
    {
        name: 'Wings',
        text: 'For starters, frying and the barbecue.',
        image: '/images/cuts/wings.webp',
    },
];

export const reviews: ({
    quote: string;
    name: string;
    role: string;
} & Sampled)[] = [
    {
        quote: 'The order is at our door before the kitchen opens, and the weight is always right.',
        name: 'Imran A.',
        role: 'Restaurant owner, Rawalpindi',
        sample: true,
    },
    {
        quote: 'I send one message at night and the birds are at my shop in Bagh the next day.',
        name: 'Sajid M.',
        role: 'Shop owner, Bagh',
        sample: true,
    },
    {
        quote: 'Month end used to mean an argument over the account. Now every delivery is written down.',
        name: 'Nadeem R.',
        role: 'Caterer, Rawalpindi',
        sample: true,
    },
];

export const questions = [
    {
        q: 'How much is a maund?',
        a: '40 kg. You can order broiler in maunds or in kilos.',
    },
    {
        q: 'What is today’s rate?',
        a: 'It changes daily, so we don’t print it here. Ask us on WhatsApp and we will tell you the rate for each bird.',
    },
    {
        q: 'Can I order more than one kind together?',
        a: 'Yes. Fill in as many birds as you like on the order form. On WhatsApp, put each kind on its own line in the same message.',
    },
    {
        q: 'How early can I order?',
        a: 'From today up to 90 days ahead. For Ramadan or a big event, the earlier you tell us, the better we can buy ahead for you.',
    },
    {
        q: 'What if the amount delivered is not the amount I ordered?',
        a: 'You pay only for what we deliver. The delivered amount is what goes on your account.',
    },
    {
        q: 'Do I have to pay the full amount at once?',
        a: 'Speak to our office. When you pay a part, we record it and the rest stays on your account. When you pay ahead, it is kept as an advance in your name.',
    },
    {
        q: 'Do you deliver to my area?',
        a: 'Tell us your town and we will say whether we deliver there, and on which days.',
    },
];
