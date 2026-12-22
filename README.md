# Household Appliance Repair Services: static website

Plain HTML, CSS and JavaScript. No build step, no frameworks, no analytics.

To view it, unzip the package and open `index.html`. To put it online, upload everything in this folder, keeping the folder structure.

## Pages

| File | Page |
| --- | --- |
| index.html | Home |
| about.html | About |
| contact.html | Contact |
| washing-machines.html | Washing Machines (overview) |
| washing-machine-repair-geelong.html | Washing Machine Repair |
| washing-machine-maintenance-geelong.html | Washing Machine Maintenance |
| dishwashers.html | Dishwashers (overview) |
| dishwasher-repairs-geelong.html | Dishwasher Repair |
| dishwasher-maintenance-geelong.html | Dishwasher Maintenance |
| dryers.html | Dryers (overview) |
| dryer-repair-geelong.html | Dryer Repair |
| dryer-maintenance-geelong.html | Dryer Maintenance |

## Assets

- `assets/css/style.css`: all layout and components
- `assets/css/fonts.css`: Outfit (headings) and Inter (body), loaded from `assets/fonts/`
- `assets/js/main.js`: mobile menu, quote forms, header shadow, scroll reveal fallback
- `assets/images/`: logo, favicons, page photos and brand logos

The only thing loaded from the internet is the Google Map in the contact section.

## Before going live

1. **Quote forms.** By default a form opens a pre-filled email to info@householdappliancerepairs.com.au in the visitor's email app, and the visitor presses send. To receive requests directly, set `FORM_ENDPOINT` at the top of `assets/js/main.js` to your form handler's address. Fields sent: name, phone, email, suburb, appliance, message.
2. **reCAPTCHA.** Add it with your form handler. The scroll-to-top button already sits above where the badge goes.
3. **Page addresses.** The files end in `.html`. If the addresses differ from the current site's, set up 301 redirects from the old ones so rankings and links carry over.
4. **Social image.** `og:image` is a relative path. Change it to a full web address once the domain is set.
