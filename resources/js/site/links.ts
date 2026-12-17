import { about, contact, home, services, shops } from '@/routes';
import { show } from '@/routes/shops';
import { shops as allShops } from '@/site/content';

export const links = [
    { label: 'Home', href: home.url() },
    { label: 'Services', href: services.url() },
    { label: 'Our shops', href: shops.url() },
    { label: 'About', href: about.url() },
    { label: 'Contact', href: contact.url() },
];

export const orderUrl = `${services.url()}#order`;

/** While there is one shop, buttons elsewhere on the website open its page. */
export const ourShopUrl = show.url(allShops[0].slug);
