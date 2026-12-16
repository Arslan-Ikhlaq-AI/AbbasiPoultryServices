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
    whatsapp: '',

    phone: { value: '0300 0000000', sample: true },
    email: { value: 'info@example.com', sample: true },
    address: { value: 'Main office, Rawalpindi', sample: true },
    hours: { value: 'Every day, 7 am to 9 pm', sample: true },
};

export const whatsappUrl = (text?: string) =>
    `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export type BirdKind = 'broiler' | 'breeder' | 'layer';

export const birds: {
    kind: BirdKind;
    name: string;
    line: string;
    text: string;
    unit: string;
    example: string;
}[] = [
    {
        kind: 'broiler',
        name: 'Broiler',
        line: 'Raised for meat',
        text: 'Tender, quick to cook, and what most shops and kitchens order every day.',
        unit: 'By the kg or maund',
        example: 'ORDER BROILER 5 MAUND',
    },
    {
        kind: 'breeder',
        name: 'Breeder',
        line: 'Larger, mature birds',
        text: 'From breeding flocks, with firmer meat that holds up to slow cooking.',
        unit: 'By the kg',
        example: 'ORDER BREEDER 50 KG',
    },
    {
        kind: 'layer',
        name: 'Layer',
        line: 'Egg-laying hens',
        text: 'Leaner birds with a fuller flavour, counted one by one and not weighed.',
        unit: 'By the bird',
        example: 'ORDER LAYER 30',
    },
];

export const services = [
    {
        title: 'Daily delivery',
        text: 'Every order goes to one of our own drivers and vehicles for the day. Order for today, or for tomorrow.',
    },
    {
        title: 'A clear daily rate',
        text: 'Poultry rates move every day. We compare farms and vendors, then set one rate for each kind of bird.',
    },
    {
        title: 'Ramadan and bulk orders',
        text: 'For busy days we buy ahead and hold stock in our own warehouse. Tell us early what you expect to need.',
    },
    {
        title: 'Customer accounts',
        text: 'Every delivery and payment is recorded against your name, so you can ask at any time what is due.',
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
export const facts = [
    {
        title: 'Daily rate',
        text: 'One rate for each kind of bird, set fresh every day.',
    },
    {
        title: 'Delivery',
        text: 'Every day. Order for today, or for tomorrow.',
    },
    {
        title: 'Warehouse',
        text: 'Our own, with stock held for Ramadan and busy days.',
    },
    {
        title: 'Ways to pay',
        text: payments.join(', '),
    },
];

export const steps = [
    {
        title: 'Send your order',
        text: 'One WhatsApp message with the kind of bird and how much you need.',
    },
    {
        title: 'We confirm it',
        text: 'You get a reply, and your order goes to a driver.',
    },
    {
        title: 'We deliver',
        text: 'The driver brings it to you, and you can pay on delivery.',
    },
];

export const shops: ({
    name: string;
    address: string;
    hours: string;
} & Sampled)[] = [
    {
        name: 'Rawalpindi shop',
        address: 'Shop address, Rawalpindi',
        hours: '8 am to 9 pm',
        sample: true,
    },
    {
        name: 'Bagh shop',
        address: 'Shop address, Bagh',
        hours: '8 am to 8 pm',
        sample: true,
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
        q: 'Can I order more than one kind together?',
        a: 'Yes. Put each kind on its own line in the same message.',
    },
    {
        q: 'What is today’s rate?',
        a: 'It changes daily, so we don’t print it here. Ask us on WhatsApp.',
    },
    {
        q: 'Do you deliver between Rawalpindi and Bagh?',
        a: 'Tell us your town and we’ll say whether a vehicle passes you and on which days.',
    },
];
