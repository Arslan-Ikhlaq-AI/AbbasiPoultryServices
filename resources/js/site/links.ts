import { about, contact, home, services, shops } from '@/routes';

export const links = [
    { label: 'Home', href: home.url() },
    { label: 'Services', href: services.url() },
    { label: 'Our shops', href: shops.url() },
    { label: 'About', href: about.url() },
    { label: 'Contact', href: contact.url() },
];

export const orderUrl = `${services.url()}#order`;
