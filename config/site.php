<?php

return [

    /*
    | Messages from the website's contact form are always saved in the
    | contact_messages table. Set CONTACT_EMAIL to also have them emailed.
    */

    'contact_email' => env('CONTACT_EMAIL'),

    /*
    | Sample content (reviews, shop addresses, phone number) is marked in
    | resources/js/site/content.ts. It shows while you build the website and
    | is left out everywhere else, so made-up details never go live.
    */

    'show_samples' => in_array(env('APP_ENV', 'production'), ['local', 'testing'], true),

];
